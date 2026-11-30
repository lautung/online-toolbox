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
const PARTIAL_ERROR = "部分本地便签无法识别，已跳过这些条目；其余便签仍可正常使用。";
const OVERFLOW_ERROR = "本地便签超过 50 条上限，仅显示前 50 条；继续新增或删除便签会丢弃超出部分。";
const UNAVAILABLE_ERROR = "当前浏览器限制了本地存储，新增或修改的便签仅在本次页面打开期间保留。";

const EMPTY_STATE: NotesState = Object.freeze({ notes: Object.freeze([]), error: "" });

function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "number" &&
    typeof item.text === "string" &&
    typeof item.createdAt === "string"
  );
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
    if (!Array.isArray(parsed))
      return Object.freeze({ notes: Object.freeze([]), error: CORRUPTED_ERROR });
    const valid = parsed.filter(isNote);
    // 读取时会做上限裁剪：写入路径（add）已经保证不超过 MAX_NOTES，所以超出只可能
    // 来自旧版本或外部写入。裁剪会隐藏这些条目，紧接着的写入还会把它们彻底覆盖，
    // 因此这里显式报错，而不是静默丢弃（见 OVERFLOW_ERROR）。
    const notes = Object.freeze(valid.slice(0, MAX_NOTES));
    const problems: string[] = [];
    if (valid.length !== parsed.length) problems.push(PARTIAL_ERROR);
    if (valid.length > MAX_NOTES) problems.push(OVERFLOW_ERROR);
    return Object.freeze({ notes, error: problems.join(" ") });
  } catch {
    return Object.freeze({ notes: Object.freeze([]), error: CORRUPTED_ERROR });
  }
}

// 便签 id 必须严格单调递增：Date.now() 在同一毫秒内会重复，而 remove(id) 按 id
// 过滤，重复 id 会一次删掉多条。这里把时间戳、内存计数器与已有最大 id 三者取上界
// 再自增，既保持 number 形态，也不会在同一毫秒内碰撞。
let lastIssuedId = 0;

function nextNoteId(existing: readonly Note[]): number {
  const maxExisting = existing.reduce((max, note) => Math.max(max, note.id), 0);
  lastIssuedId = Math.max(lastIssuedId + 1, Date.now(), maxExisting + 1);
  return lastIssuedId;
}

export function createNotesStore(options?: NotesStoreOptions): NotesStore {
  const hasExplicitStorage = options !== undefined && "storage" in options;
  const hasExplicitEventTarget = options !== undefined && "eventTarget" in options;
  const resolveStorage = (): StorageLike | null =>
    hasExplicitStorage ? (options?.storage ?? null) : defaultStorage();
  const resolveEventTarget = (): StorageEventTargetLike | null =>
    hasExplicitEventTarget
      ? (options?.eventTarget ?? null)
      : typeof window === "undefined"
        ? null
        : window;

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
      const existing = getSnapshot().notes;
      const note: Note = {
        id: nextNoteId(existing),
        text: value,
        createdAt: new Date().toLocaleString("zh-CN"),
      };
      commit([note, ...existing].slice(0, MAX_NOTES));
    },
    remove(id) {
      commit(getSnapshot().notes.filter((note) => note.id !== id));
    },
  };
}
