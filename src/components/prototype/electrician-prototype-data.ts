/**
 * PROTOTYPE ONLY — 基于 #39/#40/#42 国标调研的电工计算与示意图原型数据。
 * 严禁直接用于生产；正式实现需将纯计算逻辑抽离至 src/lib/ 并补充 vitest 覆盖。
 */

export type PrototypeBench = "calc" | "diagram";
export type PhaseMode = "three" | "single";
export type ConductorMaterial = "copper" | "aluminum";
export type InsulationType = "pvc" | "xlpe";
export type InstallMethod = "B1" | "C" | "E";
export type CalcMode = "by-current" | "by-size";
export type LoadCurve = "B" | "C" | "D";

export interface CablePreset {
  readonly id: string;
  readonly label: string;
  readonly tag: string;
  readonly note: string;
  readonly mode: CalcMode;
  readonly phase: PhaseMode;
  readonly currentA: number;
  readonly sizeMm2: number;
  readonly material: ConductorMaterial;
  readonly insulation: InsulationType;
  readonly method: InstallMethod;
  readonly ambientC: number;
  readonly circuits: number;
  readonly curve: LoadCurve;
  readonly needsRcd30mA: boolean;
}

export const CABLE_PRESETS: readonly CablePreset[] = [
  {
    id: "ac-1p5",
    label: "1.5P 挂机空调",
    tag: "单相 · 6.4 A",
    note: "1.2 kW 220V 单相穿管支路，验证小功率常用预设",
    mode: "by-current",
    phase: "single",
    currentA: 6.4,
    sizeMm2: 2.5,
    material: "copper",
    insulation: "pvc",
    method: "B1",
    ambientC: 30,
    circuits: 1,
    curve: "C",
    needsRcd30mA: true,
  },
  {
    id: "heater-6k5",
    label: "即热电热水器",
    tag: "单相 · 29.5 A",
    note: "6.5 kW 220V 潮湿卫浴回路，必须校核 ≤ 30 mA RCD",
    mode: "by-current",
    phase: "single",
    currentA: 29.5,
    sizeMm2: 6,
    material: "copper",
    insulation: "pvc",
    method: "B1",
    ambientC: 30,
    circuits: 1,
    curve: "C",
    needsRcd30mA: true,
  },
  {
    id: "pump-15kw",
    label: "15 kW 三相风机/水泵",
    tag: "三相 · 26.8 A · D型",
    note: "380V 动力回路（D 型曲线），提示须配合热继电器",
    mode: "by-current",
    phase: "three",
    currentA: 26.8,
    sizeMm2: 6,
    material: "copper",
    insulation: "pvc",
    method: "B1",
    ambientC: 30,
    circuits: 2,
    curve: "D",
    needsRcd30mA: false,
  },
  {
    id: "shop-45kw",
    label: "商铺总配干线 45 kW",
    tag: "三相 · 80.4 A · XLPE",
    note: "YJV 90°C 有孔桥架敷设，触发开关端子 70°C 耐温提醒",
    mode: "by-current",
    phase: "three",
    currentA: 80.4,
    sizeMm2: 25,
    material: "copper",
    insulation: "xlpe",
    method: "E",
    ambientC: 35,
    circuits: 2,
    curve: "C",
    needsRcd30mA: false,
  },
  {
    id: "al-under-10",
    label: "铝芯 <10 mm² 边界",
    tag: "国标红线演示",
    note: "选中 4 mm² 铝芯固定穿管，触发 GB 50054 强制禁止告警",
    mode: "by-size",
    phase: "single",
    currentA: 18,
    sizeMm2: 4,
    material: "aluminum",
    insulation: "pvc",
    method: "B1",
    ambientC: 30,
    circuits: 1,
    curve: "C",
    needsRcd30mA: false,
  },
  {
    id: "al-xlpe-gap",
    label: "铝芯 XLPE 空表位",
    tag: "拒插值演示",
    note: "铝芯 XLPE 桥架 E 在 16 mm² 无标准值，严禁外推插值",
    mode: "by-size",
    phase: "three",
    currentA: 55,
    sizeMm2: 16,
    material: "aluminum",
    insulation: "xlpe",
    method: "E",
    ambientC: 30,
    circuits: 1,
    curve: "C",
    needsRcd30mA: false,
  },
];

export const STANDARD_SIZES: readonly number[] = [
  1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240,
];

const AWG_APPROX_BY_MM2: Readonly<Record<number, string>> = {
  1.5: "约 16–15 AWG",
  2.5: "约 14–13 AWG",
  4: "约 12–11 AWG",
  6: "约 10–9 AWG",
  10: "约 8–7 AWG",
  16: "约 6–5 AWG",
  25: "约 4–3 AWG",
  35: "约 2 AWG",
  50: "约 1/0 AWG",
  70: "约 2/0 AWG",
  95: "约 3/0 AWG",
  120: "约 4/0 AWG",
  150: "约 300 kcmil",
  185: "约 350 kcmil",
  240: "约 500 kcmil",
};

type AmpacityTriple = readonly [number | null, number | null, number | null]; // [B1, C, E]

// GB/T 16895.6-2014 30°C 基准载流量表（A）；null 表示标准该组合未列示，严禁插值
const BASE_AMPACITY_30C: Readonly<
  Record<ConductorMaterial, Record<InsulationType, Record<PhaseMode, Readonly<Record<number, AmpacityTriple>>>>>
> = {
  copper: {
    pvc: {
      single: {
        1.5: [17.5, 19.5, 22],
        2.5: [24, 27, 30],
        4: [32, 36, 40],
        6: [41, 46, 51],
        10: [57, 63, 70],
        16: [76, 85, 94],
        25: [101, 112, 119],
        35: [125, 138, 148],
        50: [151, 168, 180],
        70: [192, 213, 232],
        95: [232, 258, 282],
        120: [269, 299, 328],
        150: [300, 344, 379],
        185: [341, 392, 434],
        240: [400, 461, 514],
      },
      three: {
        1.5: [15.5, 17.5, 18.5],
        2.5: [21, 24, 25],
        4: [28, 32, 34],
        6: [36, 41, 43],
        10: [50, 57, 60],
        16: [68, 76, 80],
        25: [89, 96, 101],
        35: [110, 119, 126],
        50: [134, 144, 153],
        70: [171, 184, 196],
        95: [207, 223, 238],
        120: [239, 259, 276],
        150: [269, 299, 319],
        185: [305, 341, 364],
        240: [359, 403, 430],
      },
    },
    xlpe: {
      single: {
        1.5: [23, 24, 26],
        2.5: [31, 33, 36],
        4: [42, 45, 49],
        6: [54, 58, 63],
        10: [75, 80, 86],
        16: [100, 107, 115],
        25: [133, 138, 149],
        35: [164, 171, 185],
        50: [198, 209, 225],
        70: [253, 269, 289],
        95: [306, 328, 352],
        120: [354, 382, 410],
        150: [393, 441, 473],
        185: [449, 506, 542],
        240: [528, 599, 641],
      },
      three: {
        1.5: [20, 22, 23],
        2.5: [28, 30, 32],
        4: [37, 40, 42],
        6: [48, 52, 54],
        10: [66, 71, 75],
        16: [88, 96, 100],
        25: [117, 119, 127],
        35: [144, 147, 158],
        50: [175, 179, 192],
        70: [222, 229, 246],
        95: [269, 278, 298],
        120: [312, 322, 346],
        150: [342, 371, 399],
        185: [384, 424, 456],
        240: [450, 500, 538],
      },
    },
  },
  aluminum: {
    pvc: {
      single: {
        1.5: [null, null, null],
        2.5: [18.5, 21, null],
        4: [25, 28, null],
        6: [32, 36, null],
        10: [44, 49, null],
        16: [60, 66, null],
        25: [79, 83, null],
        35: [97, 103, null],
        50: [118, 125, null],
        70: [150, 160, null],
        95: [181, 195, null],
        120: [210, 226, null],
        150: [234, 261, null],
        185: [266, 298, null],
        240: [312, 352, null],
      },
      three: {
        1.5: [null, null, null],
        2.5: [16.5, 18.5, null],
        4: [22, 25, null],
        6: [28, 32, null],
        10: [39, 44, null],
        16: [53, 59, null],
        25: [70, 73, 78],
        35: [86, 90, 96],
        50: [104, 110, 117],
        70: [133, 140, 150],
        95: [161, 170, 183],
        120: [186, 197, 212],
        150: [204, 227, 245],
        185: [230, 259, 280],
        240: [269, 305, 330],
      },
    },
    xlpe: {
      single: {
        1.5: [null, null, null],
        2.5: [null, null, null],
        4: [null, null, null],
        6: [null, null, null],
        10: [null, null, null],
        16: [76, 84, null],
        25: [101, 107, null],
        35: [125, 132, null],
        50: [152, 161, null],
        70: [194, 206, null],
        95: [236, 252, null],
        120: [274, 293, null],
        150: [null, null, null],
        185: [null, null, null],
        240: [null, null, null],
      },
      three: {
        1.5: [null, null, null],
        2.5: [null, null, null],
        4: [null, null, null],
        6: [null, null, null],
        10: [null, null, null],
        16: [71, 76, null],
        25: [93, 90, 98],
        35: [116, 112, 122],
        50: [140, 136, 149],
        70: [179, 174, 192],
        95: [217, 211, 235],
        120: [251, 245, 273],
        150: [267, 283, 316],
        185: [300, 323, 363],
        240: [351, 382, 430],
      },
    },
  },
};

// 传统 25°C 空气参考表（铜 PVC，1.5–35 mm²），供对照开关启用
const LEGACY_25C_COPPER_PVC: Readonly<Record<number, readonly [number, number]>> = {
  // [2 载流 B1, 3 载流 B1]
  1.5: [20, 18],
  2.5: [27, 24],
  4: [36, 32],
  6: [46, 41],
  10: [64, 56],
  16: [85, 75],
  25: [112, 98],
  35: [138, 122],
};

const TEMP_FACTORS_PVC: Readonly<Record<number, number>> = {
  10: 1.22,
  15: 1.17,
  20: 1.12,
  25: 1.06,
  30: 1.0,
  35: 0.94,
  40: 0.87,
  45: 0.79,
  50: 0.71,
  55: 0.61,
  60: 0.5,
};

const TEMP_FACTORS_XLPE: Readonly<Record<number, number>> = {
  10: 1.15,
  15: 1.12,
  20: 1.08,
  25: 1.04,
  30: 1.0,
  35: 0.96,
  40: 0.91,
  45: 0.87,
  50: 0.82,
  55: 0.76,
  60: 0.71,
};

const GROUPING_B1_C: Readonly<Record<number, number>> = {
  1: 1.0,
  2: 0.8,
  3: 0.7,
  4: 0.65,
  5: 0.6,
  6: 0.57,
  7: 0.54,
  8: 0.52,
  9: 0.5,
  12: 0.45,
  16: 0.41,
  20: 0.38,
};

const GROUPING_E: Readonly<Record<number, number>> = {
  1: 1.0,
  2: 0.88,
  3: 0.82,
  4: 0.79,
  6: 0.76,
  9: 0.73,
};

export const AMBIENT_OPTIONS = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60] as const;
export const CIRCUIT_OPTIONS = [1, 2, 3, 4, 5, 6, 9, 12] as const;

export const BREAKER_RATINGS = [
  6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630,
] as const;

export interface CableTierRow {
  readonly sizeMm2: number;
  readonly iTab: number | null;
  readonly iZ: number | null;
  readonly legacy25C: number | null;
  readonly suggestedIn: number | null;
  readonly breakerType: "MCB" | "MCCB" | null;
  readonly loadPct: number | null;
  readonly status: "recommended" | "compliant" | "overload" | "unlisted" | "al-prohibited";
  readonly statusLabel: string;
  readonly awgApprox: string;
}

export interface TierAlert {
  readonly id: string;
  readonly level: "ok" | "warn" | "danger";
  readonly field?: "conductor" | "insulation" | "method" | "breaker" | "general";
  readonly title: string;
  readonly detail: string;
}

export interface CablePrototypeResult {
  readonly k1: number;
  readonly k2: number;
  readonly combinedFactor: number;
  readonly recommended: CableTierRow | null;
  readonly activeRow: CableTierRow | null;
  readonly comparisonRows: readonly CableTierRow[];
  readonly allRows: readonly CableTierRow[];
  readonly alerts: readonly TierAlert[];
  readonly overallSeverity: "ok" | "warn" | "danger";
}

function methodIndex(method: InstallMethod): 0 | 1 | 2 {
  if (method === "B1") return 0;
  if (method === "C") return 1;
  return 2;
}

function getTempFactor(insulation: InsulationType, ambientC: number): number {
  const table = insulation === "pvc" ? TEMP_FACTORS_PVC : TEMP_FACTORS_XLPE;
  if (table[ambientC] !== undefined) return table[ambientC];
  const maxTheta = insulation === "pvc" ? 70 : 90;
  if (ambientC >= maxTheta) return 0;
  return Number(Math.sqrt((maxTheta - ambientC) / (maxTheta - 30)).toFixed(2));
}

function getGroupingFactor(method: InstallMethod, circuits: number): number {
  if (method === "E") {
    return GROUPING_E[circuits] ?? GROUPING_B1_C[circuits] ?? 0.73;
  }
  return GROUPING_B1_C[circuits] ?? 0.38;
}

function findNextBreaker(currentA: number): { rating: number; kind: "MCB" | "MCCB" } | null {
  for (const r of BREAKER_RATINGS) {
    if (r >= currentA) {
      return { rating: r, kind: r <= 125 ? "MCB" : "MCCB" };
    }
  }
  return null;
}

function findMaxBreakerUnderIz(iz: number, ib: number): { rating: number; kind: "MCB" | "MCCB" } | null {
  let candidate: number | null = null;
  for (const r of BREAKER_RATINGS) {
    if (r >= ib && r <= iz) {
      candidate = r;
    }
  }
  if (candidate !== null) {
    return { rating: candidate, kind: candidate <= 125 ? "MCB" : "MCCB" };
  }
  const fallback = findNextBreaker(ib);
  return fallback;
}

export interface CableInputState {
  readonly mode: CalcMode;
  readonly phase: PhaseMode;
  readonly currentA: number;
  readonly sizeMm2: number;
  readonly material: ConductorMaterial;
  readonly insulation: InsulationType;
  readonly method: InstallMethod;
  readonly ambientC: number;
  readonly circuits: number;
  readonly curve: LoadCurve;
  readonly needsRcd30mA: boolean;
  readonly showLegacy25C: boolean;
}

export function evaluateCablePrototype(input: CableInputState): CablePrototypeResult {
  const k1 = getTempFactor(input.insulation, input.ambientC);
  const k2 = getGroupingFactor(input.method, input.circuits);
  const combinedFactor = Number((k1 * k2).toFixed(3));
  const idx = methodIndex(input.method);
  const table = BASE_AMPACITY_30C[input.material][input.insulation][input.phase];

  const rawRows: CableTierRow[] = STANDARD_SIZES.map((size) => {
    const iTab = table[size]?.[idx] ?? null;
    const isAlUnder10 = input.material === "aluminum" && size < 10;
    const iZ = iTab !== null ? Number((iTab * combinedFactor).toFixed(1)) : null;
    const legacy25C =
      input.material === "copper" && input.insulation === "pvc" && input.method === "B1"
        ? (LEGACY_25C_COPPER_PVC[size]?.[input.phase === "single" ? 0 : 1] ?? null)
        : null;
    const breakerMatch =
      iZ !== null && input.currentA > 0 ? findMaxBreakerUnderIz(iZ, input.currentA) : null;
    const loadPct =
      iZ !== null && iZ > 0 && input.currentA > 0
        ? Math.round((input.currentA / iZ) * 100)
        : null;

    let status: CableTierRow["status"] = "compliant";
    let statusLabel = "合规余量";

    if (iTab === null || iZ === null) {
      status = "unlisted";
      statusLabel = "规范未列示";
    } else if (isAlUnder10) {
      status = "al-prohibited";
      statusLabel = "铝芯 <10 mm² 禁用";
    } else if (input.currentA > iZ) {
      status = "overload";
      statusLabel = `载流不足 (${loadPct}%)`;
    }

    return {
      sizeMm2: size,
      iTab,
      iZ,
      legacy25C,
      suggestedIn: breakerMatch?.rating ?? null,
      breakerType: breakerMatch?.kind ?? null,
      loadPct,
      status,
      statusLabel,
      awgApprox: AWG_APPROX_BY_MM2[size] ?? "—",
    };
  });

  const firstCompliantIdx = rawRows.findIndex(
    (row) => row.status === "compliant" && row.iZ !== null && row.iZ >= input.currentA,
  );

  const allRows: CableTierRow[] = rawRows.map((row, index) =>
    index === firstCompliantIdx
      ? { ...row, status: "recommended", statusLabel: "推荐最小合规" }
      : row,
  );

  const recommended = firstCompliantIdx >= 0 ? allRows[firstCompliantIdx] : null;
  const activeRow =
    input.mode === "by-size"
      ? (allRows.find((r) => r.sizeMm2 === input.sizeMm2) ?? null)
      : recommended;

  // 选取比选邻近档位（N-1 / 推荐 N / N+1），无推荐时展示关键参考 3 档
  let comparisonRows: CableTierRow[];
  if (input.mode === "by-size") {
    const selIdx = Math.max(0, allRows.findIndex((r) => r.sizeMm2 === input.sizeMm2));
    const start = Math.max(0, Math.min(selIdx - 1, allRows.length - 3));
    comparisonRows = allRows.slice(start, start + 3);
  } else if (firstCompliantIdx >= 0) {
    const start = Math.max(0, Math.min(firstCompliantIdx - 1, allRows.length - 3));
    comparisonRows = allRows.slice(start, start + 3);
  } else {
    comparisonRows = allRows.slice(-3);
  }

  const alerts: TierAlert[] = [];

  if (!Number.isFinite(input.currentA) || input.currentA <= 0) {
    alerts.push({
      id: "invalid-ib",
      level: "danger",
      field: "general",
      title: "计算电流必须大于 0 A",
      detail: "请输入有效的正值计算电流 Ib，以便按 Ib ≤ In ≤ Iz 校核截面与保护电器。",
    });
  }

  if (activeRow?.status === "unlisted") {
    alerts.push({
      id: "unlisted-cell",
      level: "danger",
      field: "method",
      title: "规范未列示该组合（严禁外推插值）",
      detail: `GB/T 16895.6-2014 未在当前「${input.material === "aluminum" ? "铝芯" : "铜芯"} + ${input.insulation.toUpperCase()} + ${input.method}」组合下列出 ${activeRow.sizeMm2} mm² 基准值；请改选铜芯、切换敷设方式或增大标称截面。`,
    });
  }

  if (
    (input.mode === "by-size" && input.material === "aluminum" && input.sizeMm2 < 10) ||
    (input.mode === "by-current" && input.material === "aluminum")
  ) {
    if (input.mode === "by-size" && input.sizeMm2 < 10) {
      alerts.push({
        id: "al-under-10-error",
        level: "danger",
        field: "conductor",
        title: "违反 GB 50054-2011 最小机械强度规定",
        detail: "表 3.2.2 规定穿导管/槽盒固定敷设铝导体最小标称截面为 10 mm²（民用建筑推荐优先采用铜芯）。",
      });
    } else {
      alerts.push({
        id: "al-min-10-note",
        level: "warn",
        field: "conductor",
        title: "铝芯固定敷设下限 10 mm² 已自动启用",
        detail: "已按 GB 50054-2011 自动跳过 10 mm² 以下规格；同时注意铜铝过渡接头防电化学腐蚀。",
      });
    }
  }

  if (activeRow && activeRow.iZ !== null && activeRow.suggestedIn !== null) {
    if (activeRow.suggestedIn > activeRow.iZ) {
      alerts.push({
        id: "in-gt-iz",
        level: "danger",
        field: "breaker",
        title: `保护失配红线：空开 In (${activeRow.suggestedIn} A) > 载流量 Iz (${activeRow.iZ} A)`,
        detail: "违反 GB 50054-2011 第 6.3.3 条 Ib ≤ In ≤ Iz，线路可能过热起火而断路器不跳闸，请升级一档标称截面。",
      });
    }
  }

  if (input.mode === "by-current" && !recommended && input.currentA > 0) {
    alerts.push({
      id: "exceed-240",
      level: "danger",
      field: "general",
      title: `超出单拼 240 mm² 载流上限（Ib = ${input.currentA} A）`,
      detail: "建议改为多拼并联电缆、封闭母线槽方案，并交由设计院做专业负荷与热稳定核算。",
    });
  }

  if (input.insulation === "xlpe") {
    alerts.push({
      id: "xlpe-terminal",
      level: "warn",
      field: "insulation",
      title: "XLPE 90°C 开关端子耐温核对提醒",
      detail: "90°C 载流量高于 PVC 约 20%–30%，但若配电箱空开/塑壳接线端子仅按 70°C 考核，须按 70°C 口径降容校核。",
    });
  }

  if (input.curve === "D") {
    alerts.push({
      id: "motor-relay",
      level: "warn",
      field: "breaker",
      title: "直接起动电机请配合热继电器",
      detail: "D 型曲线仅防起动瞬间误跳与短路；电机过载热保护整定与星三角选型请联动「三相电机与星三角起动」工具。",
    });
  }

  if (input.needsRcd30mA && input.currentA > 125) {
    alerts.push({
      id: "rcd-125",
      level: "danger",
      field: "breaker",
      title: "大电流干线 (>125 A) 禁止整定 30 mA 瞬时漏保",
      detail: "干线正常泄漏电流易误跳；请改用 100–300 mA / 0.1–0.3 s 选择性延时漏保，末端再分设 ≤ 30 mA。",
    });
  } else if (input.needsRcd30mA) {
    alerts.push({
      id: "rcd-30ma",
      level: "ok",
      field: "breaker",
      title: "末端电击防护：已匹配 ≤ 30 mA 瞬时 RCD/RCBO",
      detail: "符合 GB 51348-2019 第 7.5.5 条对插座及潮湿/手持设备回路的附加防护要求。",
    });
  }

  if (input.circuits >= 4) {
    alerts.push({
      id: "bundle-k2",
      level: "warn",
      field: "method",
      title: `多回路成束折减显著（k2 = ${k2}）`,
      detail: `当前并列 ${input.circuits} 回路，单管多线或紧靠成束载流量大幅折减，且穿管应校核填充率 ≤ 40%。`,
    });
  }

  if (alerts.length === 0 && activeRow && activeRow.iZ !== null) {
    alerts.push({
      id: "all-clear",
      level: "ok",
      field: "general",
      title: `施工估算通过：Ib (${input.currentA} A) ≤ In (${activeRow.suggestedIn ?? "—"} A) ≤ Iz (${activeRow.iZ} A)`,
      detail: `当前裕度 ${Math.max(0, 100 - (activeRow.loadPct ?? 0))}%；长距离支路建议联动「线路电压降计算」核对 ≤ 3% 限值。`,
    });
  }

  const overallSeverity = alerts.some((a) => a.level === "danger")
    ? "danger"
    : alerts.some((a) => a.level === "warn")
      ? "warn"
      : "ok";

  return {
    k1,
    k2,
    combinedFactor,
    recommended,
    activeRow,
    comparisonRows,
    allRows,
    alerts,
    overallSeverity,
  };
}

export interface WiringRoiSpec {
  readonly id: "two-way-switch" | "star-delta" | "grounding-color" | "conduit-fill";
  readonly slug: string;
  readonly title: string;
  readonly recommendation: "interactive-svg" | "stepped-svg-plus-table" | "table-primary-mini-svg" | "table-only";
  readonly recommendationLabel: string;
  readonly devCost: string;
  readonly errorPreventionValue: string;
  readonly reason: string;
}

export const WIRING_ROI_SPECS: readonly WiringRoiSpec[] = [
  {
    id: "two-way-switch",
    slug: "two-way-switch-wiring",
    title: "双控与多控开关接线仿真",
    recommendation: "interactive-svg",
    recommendationLabel: "建议配交互轻量 SVG",
    devCost: "中（约 120 行纯 JSX SVG）",
    errorPreventionValue: "极高",
    reason: "核心痛点是双联线跳线通断与“零线误入开关”隐患，静态文字/表格极难直观看懂开关拨动后电流路径变化。",
  },
  {
    id: "star-delta",
    slug: "motor-star-delta",
    title: "三相电机与星三角起动",
    recommendation: "stepped-svg-plus-table",
    recommendationLabel: "建议配 2 态轻量 SVG + 整定表",
    devCost: "低-中（2 态静态路径切换）",
    errorPreventionValue: "极高",
    reason: "需一眼区分主线热继电器（1.0–1.05 IN）与绕组内接（0.58 IN）安装点，配合 Y/Δ 接触器吸合表防止接错烧电机。",
  },
  {
    id: "grounding-color",
    slug: "wiring-color-grounding",
    title: "相序线色与接地规范",
    recommendation: "table-primary-mini-svg",
    recommendationLabel: "建议对照表为主 + 极简拓扑 SVG",
    devCost: "低（表为主 + 3 态简化拓扑）",
    errorPreventionValue: "高",
    reason: "L1/L2/L3/N/PE 线色与接地电阻阻值由结构化色标对照表秒查最高效；仅 TN-S / TN-C-S / TT 分开点适合用极简框图示意。",
  },
  {
    id: "conduit-fill",
    slug: "conduit-tray-fill",
    title: "穿管与桥架填充率（含 IP/SELV/照度）",
    recommendation: "table-only",
    recommendationLabel: "建议纯结构化对照表 / 进度条",
    devCost: "极低",
    errorPreventionValue: "中-高",
    reason: "数值门槛明确（40%/50%、IP 数字矩阵、LPD 限值），进度条 + 分档对照表零缩放变形且移动端最易读，无需复杂 SVG。",
  },
];
