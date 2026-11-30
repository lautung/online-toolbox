// 本地便签外部存储（useSyncExternalStore 适配器）。
// 收拢存储键、数据清洗、损坏/写入失败的可见错误与跨标签页同步；
// 服务端快照为稳定常量，存储接口可注入以便测试。

import type { StorageEventTargetLike, StorageLike } from "./visitor-state";

const NOTES_STORAGE_KEY = "toolbox:notes:v1";
const MAX_NOTES = 50;

export interface Note {
  readonly id: number;
  readonly text: string;
  readonly createdAt: string;
}

export interface NotesState {
  readonly notes: readonly Note[];
  readonly error: string;
}

export interface NotesStoreOptions {
  storage?: StorageLike | null;
  eventTarget?: StorageEventTargetLike | null;
}

export interface NotesStore {
  getSnapshot(): NotesState;
  getServerSnapshot(): NotesState;
  subscribe(listener: () => void): () => void;
  add(text: string): void;
  remove(id: number): void;
}

const CORRUPTED_ERROR = "本地便签数据已损坏，无法读取；新增便签会覆盖损坏的数据。";
const UNAVAILABLE_ERROR = "当前浏览器限制了本地存储，新增或修改的便签仅在本次页面打开期间保留。";

const EMPTY_STATE: NotesState = Object.freeze({ notes: Object.freeze([]), error: "" });

function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "number" && typeof item.text === "string" && typeof item.createdAt === "string";
}

function defaultStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readState(storage: StorageLike | null): NotesState {
  if (!storage) return EMPTY_STATE;
  try {
    const raw = storage.getItem(NOTES_STORAGE_KEY);
    if (raw === null) return EMPTY_STATE;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return Object.freeze({ notes: Object.freeze([]), error: CORRUPTED_ERROR });
    return Object.freeze({ notes: Object.freeze(parsed.filter(isNote).slice(0, MAX_NOTES)), error: "" });
  } catch {
    return Object.freeze({ notes: Object.freeze([]), error: CORRUPTED_ERROR });
  }
}

export function createNotesStore(options?: NotesStoreOptions): NotesStore {
  const hasExplicitStorage = options !== undefined && "storage" in options;
  const hasExplicitEventTarget = options !== undefined && "eventTarget" in options;
  const resolveStorage = (): StorageLike | null => (hasExplicitStorage ? (options?.storage ?? null) : defaultStorage());
  const resolveEventTarget = (): StorageEventTargetLike | null =>
    hasExplicitEventTarget ? (options?.eventTarget ?? null) : typeof window === "undefined" ? null : window;

  let cached: NotesState | null = null;
  let attachedTarget: StorageEventTargetLike | null = null;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());

  const onStorage = (event: { readonly key: string | null }) => {
    if (event.key !== null && event.key !== NOTES_STORAGE_KEY) return;
    cached = readState(resolveStorage());
    notify();
  };

  const getSnapshot = (): NotesState => {
    if (cached !== null) return cached;
    if (!hasExplicitStorage && typeof window === "undefined") return EMPTY_STATE;
    cached = readState(resolveStorage());
    return cached;
  };

  const commit = (notes: readonly Note[]) => {
    const storage = resolveStorage();
    let error = "";
    if (!storage) {
      error = UNAVAILABLE_ERROR;
    } else {
      try {
        storage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
      } catch {
        error = UNAVAILABLE_ERROR;
      }
    }
    cached = Object.freeze({ notes: Object.freeze([...notes]), error });
    notify();
  };

  return {
    getSnapshot,
    getServerSnapshot: () => EMPTY_STATE,
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1) {
        const target = resolveEventTarget();
        if (target) {
          target.addEventListener("storage", onStorage);
          attachedTarget = target;
        }
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && attachedTarget) {
          attachedTarget.removeEventListener("storage", onStorage);
          attachedTarget = null;
        }
      };
    },
    add(text) {
      const value = text.trim();
      if (!value) return;
      const note: Note = { id: Date.now() + getSnapshot().notes.length, text: value, createdAt: new Date().toLocaleString("zh-CN") };
      commit([note, ...getSnapshot().notes].slice(0, MAX_NOTES));
    },
    remove(id) {
      commit(getSnapshot().notes.filter((note) => note.id !== id));
    },
  };
}
