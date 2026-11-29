// 电气工程（供配电系统）与结构工程共享域契约及纯函数校验、截断、格式化原语。
// 遵循 CONTEXT.md 受控领域词汇，保持纯 TypeScript、零 React/DOM 依赖。

export type EngineeringDomain = "electrical" | "structural";
export type AlertLevel = "ok" | "warn" | "danger";

export interface EngineeringAlert {
  readonly id: string;
  readonly level: AlertLevel;
  readonly title: string;
  readonly detail: string;
}

export interface StandardRef {
  readonly code: string;
  readonly clause?: string;
  readonly note: string;
}

export interface PresetItem<T> {
  readonly id: string;
  readonly label: string;
  readonly tag: string;
  readonly note?: string;
  readonly data: T;
}

export interface RelatedToolLinkItem {
  readonly href: string;
  readonly label: string;
}

export const SQRT2 = Math.SQRT2;
export const SQRT3 = Math.sqrt(3);

function toFiniteNumber(raw: number | string): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) ? raw : null;
  }
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

/** 解析表单文本或数字输入；空白或非有限值返回 NaN（由各工具求解器统一报错）。 */
export function parseField(raw: string | number): number {
  const value = toFiniteNumber(raw);
  return value === null ? Number.NaN : value;
}

/** 校验并解析严格大于 0 的有限数值（如功率、电压、跨度、截面尺寸）。 */
export function parsePositiveNumber(raw: number | string): number | null {
  const value = toFiniteNumber(raw);
  if (value === null || value <= 0) return null;
  return value;
}

/** 校验并解析大于等于 0 的有限数值（如电缆长度、附加荷载）。 */
export function parseNonNegativeNumber(raw: number | string): number | null {
  const value = toFiniteNumber(raw);
  if (value === null || value < 0) return null;
  return value;
}

/** 校验并解析位于 (0, 1] 区间的系数（如功率因数 cosφ、效率 η、折减系数）。 */
export function parseUnitFactor(raw: number | string): number | null {
  return parseNumberInRange(raw, 0, 1, { minInclusive: false, maxInclusive: true });
}

/** 校验并解析位于指定区间内的有限数值，默认两端闭区间。 */
export function parseNumberInRange(
  raw: number | string,
  min: number,
  max: number,
  options?: { readonly minInclusive?: boolean; readonly maxInclusive?: boolean },
): number | null {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) return null;
  const value = toFiniteNumber(raw);
  if (value === null) return null;
  const minInclusive = options?.minInclusive ?? true;
  const maxInclusive = options?.maxInclusive ?? true;
  if (minInclusive ? value < min : value <= min) return null;
  if (maxInclusive ? value > max : value >= max) return null;
  return value;
}

/** 将数值截断到闭区间 [min, max] 内；NaN 或无效上下限返回 NaN，-0 归一化为 0。 */
export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min > max || Number.isNaN(value)) {
    return Number.NaN;
  }
  const clamped = Math.min(max, Math.max(min, value));
  return Object.is(clamped, -0) ? 0 : clamped;
}

/** 将有限数值四舍五入至指定小数位（0–15），并将 -0 归一化为 0；非有限值返回 NaN。 */
export function roundTo(value: number, digits = 2): number {
  if (!Number.isFinite(value)) return Number.NaN;
  const safeDigits = Math.min(15, Math.max(0, Math.trunc(digits)));
  const rounded = Number(value.toFixed(safeDigits));
  return Object.is(rounded, -0) ? 0 : rounded;
}

/** 格式化计算数值并去除多余尾零；非有限值返回兜底占位符（默认 "—"）。 */
export function formatEngineeringNumber(value: number, digits = 2, fallback = "—"): string {
  if (!Number.isFinite(value)) return fallback;
  return String(roundTo(value, digits));
}

/** 格式化带单位的计算结果；非有限值返回兜底占位符（默认 "—"）。 */
export function formatEngineeringWithUnit(
  value: number,
  unit: string,
  digits = 2,
  fallback = "—",
): string {
  if (!Number.isFinite(value)) return fallback;
  return `${formatEngineeringNumber(value, digits, fallback)} ${unit}`;
}

/** 将比例值格式化为百分比字符串（例如 0.854 -> "85.4%"）；非有限值返回兜底占位符。 */
export function formatPercent(ratio: number, digits = 1, fallback = "—"): string {
  if (!Number.isFinite(ratio)) return fallback;
  return `${formatEngineeringNumber(ratio * 100, digits, fallback)}%`;
}

/** 根据分级告警集合归纳整体严重度（danger > warn > ok）。 */
export function overallAlertSeverity(alerts: readonly EngineeringAlert[]): AlertLevel {
  if (alerts.some((alert) => alert.level === "danger")) return "danger";
  if (alerts.some((alert) => alert.level === "warn")) return "warn";
  return "ok";
}

/** 剥离互链路径中的查询参数与片段，确保跨工具跳转严格无参、不泄露输入。 */
export function stripHrefQuery(href: string): string {
  const qIndex = href.indexOf("?");
  const hIndex = href.indexOf("#");
  let end = href.length;
  if (qIndex !== -1) end = Math.min(end, qIndex);
  if (hIndex !== -1) end = Math.min(end, hIndex);
  return href.slice(0, end);
}
