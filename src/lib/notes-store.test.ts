import { describe, expect, it } from "vitest";
import { createNotesStore } from "./notes-store";
import type { StorageEventLike, StorageEventTargetLike, StorageLike } from "./visitor-state";

function memoryStorage(initial: Record<string, string> = {}, failWrites = false) {
  const map = new Map(Object.entries(initial));
  const storage: StorageLike = {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      if (failWrites) throw new Error("QuotaExceededError");
      map.set(key, value);
    },
  };
  return { map, storage };
}

describe("notes store", () => {
  it("starts empty on first visit and returns a stable server snapshot", () => {
    const store = createNotesStore({ storage: memoryStorage().storage, eventTarget: null });
    expect(store.getSnapshot().notes).toEqual([]);
    expect(store.getSnapshot().error).toBe("");
    expect(store.getServerSnapshot()).toBe(store.getServerSnapshot());
    expect(store.getSnapshot()).toBe(store.getSnapshot());
  });

  it("adds, persists, trims and removes notes", () => {
    const { storage, map } = memoryStorage();
    const store = createNotesStore({ storage, eventTarget: null });
    store.add("  买牛奶  ");
    store.add("   ");
    expect(store.getSnapshot().notes.map((note) => note.text)).toEqual(["买牛奶"]);
    expect(JSON.parse(map.get("toolbox:notes:v1")!)).toHaveLength(1);
    store.remove(store.getSnapshot().notes[0].id);
    expect(store.getSnapshot().notes).toEqual([]);
  });

  it("caps notes at 50", () => {
    const store = createNotesStore({ storage: memoryStorage().storage, eventTarget: null });
    for (let i = 0; i < 55; i += 1) store.add(`n${i}`);
    expect(store.getSnapshot().notes).toHaveLength(50);
    expect(store.getSnapshot().notes[0].text).toBe("n54");
  });

  it("reports visible error for corrupted JSON and keeps working", () => {
    const store = createNotesStore({ storage: memoryStorage({ "toolbox:notes:v1": "{oops" }).storage, eventTarget: null });
    const snapshot = store.getSnapshot();
    expect(snapshot.notes).toEqual([]);
    expect(snapshot.error).not.toBe("");
    store.add("新便签");
    expect(store.getSnapshot().notes).toHaveLength(1);
  });

  it("reports error for non-array payloads and drops malformed entries", () => {
    const bad = createNotesStore({ storage: memoryStorage({ "toolbox:notes:v1": "{\"a\":1}" }).storage, eventTarget: null });
    expect(bad.getSnapshot().error).not.toBe("");
    const mixed = createNotesStore({
      storage: memoryStorage({ "toolbox:notes:v1": JSON.stringify([{ id: 1, text: "ok", createdAt: "t" }, { id: "x" }, null]) }).storage,
      eventTarget: null,
    });
    expect(mixed.getSnapshot().notes).toEqual([{ id: 1, text: "ok", createdAt: "t" }]);
  });

  it("keeps notes in memory and shows an error when writes fail", () => {
    const store = createNotesStore({ storage: memoryStorage({}, true).storage, eventTarget: null });
    store.add("临时");
    expect(store.getSnapshot().notes.map((note) => note.text)).toEqual(["临时"]);
    expect(store.getSnapshot().error).toContain("本地存储");
  });

  it("reports an error when storage is unavailable", () => {
    const store = createNotesStore({ storage: null, eventTarget: null });
    store.add("无存储");
    expect(store.getSnapshot().notes).toHaveLength(1);
    expect(store.getSnapshot().error).not.toBe("");
  });

  it("notifies subscribers and syncs from storage events", () => {
    const { storage, map } = memoryStorage();
    const listeners = new Set<(event: StorageEventLike) => void>();
    const eventTarget: StorageEventTargetLike = {
      addEventListener: (_t, l) => void listeners.add(l),
      removeEventListener: (_t, l) => void listeners.delete(l),
    };
    const store = createNotesStore({ storage, eventTarget });
    let calls = 0;
    const unsubscribe = store.subscribe(() => { calls += 1; });
    store.add("a");
    expect(calls).toBe(1);
    map.set("toolbox:notes:v1", JSON.stringify([{ id: 9, text: "other tab", createdAt: "t" }]));
    listeners.forEach((l) => l({ key: "toolbox:notes:v1" }));
    expect(store.getSnapshot().notes[0].text).toBe("other tab");
    expect(calls).toBe(2);
    unsubscribe();
    expect(listeners.size).toBe(0);
  });
});
