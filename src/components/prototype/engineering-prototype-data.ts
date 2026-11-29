// PROTOTYPE ONLY — 供 #58 低保真交互原型评审使用，不代表已核定最终全量型钢数据表。

export type DemoTabId = "short-circuit" | "lightning" | "steel-catalog" | "beam-rc" | "svg-matrix";
export type AlertLevel = "ok" | "warn" | "danger";

export interface PrototypeAlert {
  readonly id: string;
  readonly level: AlertLevel;
  readonly title: string;
  readonly detail: string;
}

export interface ShortCircuitInput {
  presetId: string;
  hvVoltageKv: 10 | 35;
  upstreamMva: number;
  cableKm: number;
  cableX0: number;
  transformerKva: 630 | 1000 | 1600;
  ukPercent: number;
  faultBus: "F1" | "F2";
  cFactor: 1.0 | 1.05 | 1.1;
}

export const SHORT_CIRCUIT_PRESETS: readonly {
  id: string;
  label: string;
  tag: string;
  value: ShortCircuitInput;
}[] = [
  {
    id: "10kv-1000",
    label: "10kV 典型 1000 kVA 变电所",
    tag: "Uk=4.5% · F2 低压母线",
    value: {
      presetId: "10kv-1000",
      hvVoltageKv: 10,
      upstreamMva: 250,
      cableKm: 0.8,
      cableX0: 0.08,
      transformerKva: 1000,
      ukPercent: 4.5,
      faultBus: "F2",
      cFactor: 1.05,
    },
  },
  {
    id: "10kv-1600-high",
    label: "1600 kVA 高容量高压进线",
    tag: "Sd=500 MVA · 接近 50kA 分断",
    value: {
      presetId: "10kv-1600-high",
      hvVoltageKv: 10,
      upstreamMva: 500,
      cableKm: 0.2,
      cableX0: 0.08,
      transformerKva: 1600,
      ukPercent: 4.5,
      faultBus: "F2",
      cFactor: 1.05,
    },
  },
  {
    id: "35kv-f1",
    label: "35kV 变电站高压侧 F1",
    tag: "高压侧短路复核",
    value: {
      presetId: "35kv-f1",
      hvVoltageKv: 35,
      upstreamMva: 600,
      cableKm: 2.5,
      cableX0: 0.1,
      transformerKva: 1600,
      ukPercent: 6.5,
      faultBus: "F1",
      cFactor: 1.05,
    },
  },
];

export function evalShortCircuit(input: ShortCircuitInput) {
  const sj = 100; // MVA
  const xSys = sj / Math.max(input.upstreamMva, 10);
  const uAvgKv = input.hvVoltageKv === 10 ? 10.5 : 37;
  const xLine = (input.cableX0 * input.cableKm * sj) / (uAvgKv * uAvgKv);
  const xTrans = (input.ukPercent / 100) * (sj / (input.transformerKva / 1000));

  const xTotal = input.faultBus === "F1" ? xSys + xLine : xSys + xLine + xTrans;
  const uRef = input.faultBus === "F1" ? input.hvVoltageKv : 0.4;
  const iBaseKa = sj / (Math.sqrt(3) * uRef);
  const ik3 = (input.cFactor * iBaseKa) / xTotal;
  const ik2 = ik3 * 0.866;
  const kappa = input.faultBus === "F1" ? 1.8 : 1.7;
  const ip = Math.SQRT2 * kappa * ik3;
  const sk = Math.sqrt(3) * uRef * ik3;

  const xSum = Math.max(xTotal, 0.0001);
  const shareSys = (xSys / xSum) * 100;
  const shareLine = (xLine / xSum) * 100;
  const shareTrans = input.faultBus === "F1" ? 0 : (xTrans / xSum) * 100;

  const alerts: PrototypeAlert[] = [];
  if (input.faultBus === "F2" && input.transformerKva > 1250) {
    alerts.push({
      id: "sc-lv-cap",
      level: "warn",
      title: "0.4 kV 单台大容量提醒",
      detail: `配变 ${input.transformerKva} kVA 超过 1250 kVA，低压母线 I"k ≈ ${ik3.toFixed(1)} kA，须复核低压主进线断路器分断能力与母线动热稳定。`,
    });
  }
  if (ik3 > 45 && input.faultBus === "F2") {
    alerts.push({
      id: "sc-high-ka",
      level: "danger",
      title: "低压侧预期短路电流偏高",
      detail: `Ik(3) = ${ik3.toFixed(1)} kA（峰值 ${ip.toFixed(1)} kA），常规 50 kA 低压框架断路器裕度紧张，建议核查 Uk% 或拆分母线分段。`,
    });
  } else {
    alerts.push({
      id: "sc-ok",
      level: "ok",
      title: "实用标幺值估算完成",
      detail: `${input.faultBus === "F1" ? `${input.hvVoltageKv} kV 高压侧` : "0.4 kV 低压母线"} 电压系数 c = ${input.cFactor.toFixed(2)}，总电抗 X* = ${xTotal.toFixed(3)}（Sj = 100 MVA）。`,
    });
  }

  return {
    xSys,
    xLine,
    xTrans,
    xTotal,
    ik3,
    ik2,
    ip,
    sk,
    shareSys,
    shareLine,
    shareTrans,
    alerts,
  };
}

export interface LightningInput {
  presetId: string;
  category: 1 | 2 | 3;
  mode: "single" | "double";
  rodHeight: number;
  targetHeight: number;
  rodSpacing: number;
}

export const LIGHTNING_PRESETS: readonly {
  id: string;
  label: string;
  tag: string;
  value: LightningInput;
}[] = [
  {
    id: "cat2-single",
    label: "二类防雷 · 单支 24m 接闪杆",
    tag: "hr = 45 m · hx = 12 m",
    value: {
      presetId: "cat2-single",
      category: 2,
      mode: "single",
      rodHeight: 24,
      targetHeight: 12,
      rodSpacing: 20,
    },
  },
  {
    id: "cat3-double",
    label: "三类防雷 · 双等高杆联合保护",
    tag: "hr = 60 m · D = 26 m",
    value: {
      presetId: "cat3-double",
      category: 3,
      mode: "double",
      rodHeight: 28,
      targetHeight: 15,
      rodSpacing: 26,
    },
  },
  {
    id: "cat1-clamp",
    label: "一类防雷 · h > hr 截断警示示例",
    tag: "hr = 30 m · h = 36 m 越界",
    value: {
      presetId: "cat1-clamp",
      category: 1,
      mode: "single",
      rodHeight: 36,
      targetHeight: 14,
      rodSpacing: 18,
    },
  },
];

export function evalLightning(input: LightningInput) {
  const hr = input.category === 1 ? 30 : input.category === 2 ? 45 : 60;
  const clamped = input.rodHeight > hr;
  const hEff = Math.min(input.rodHeight, hr);
  const hx = Math.min(input.targetHeight, hEff);

  const rx =
    Math.sqrt(Math.max(0, hEff * (2 * hr - hEff))) -
    Math.sqrt(Math.max(0, hx * (2 * hr - hx)));
  const r0 = Math.sqrt(Math.max(0, hEff * (2 * hr - hEff)));
  const b0 =
    input.mode === "double"
      ? Math.sqrt(Math.max(0, rx * rx - (input.rodSpacing / 2) ** 2))
      : 0;
  const h0 = input.mode === "double" ? hr - Math.sqrt(Math.max(0, hr * hr - (input.rodSpacing / 2) ** 2)) : 0;

  const alerts: PrototypeAlert[] = [];
  if (clamped) {
    alerts.push({
      id: "lt-clamp",
      level: "danger",
      title: "接闪杆高度 h > 滚球半径 hr（红线截断）",
      detail: `按 GB 50057-2010 附录 D，h (${input.rodHeight} m) > hr (${hr} m) 时，保护半径强制按 h = hr (${hr} m) 计算，严禁直接套用未截断公式外推。`,
    });
  }
  if (input.targetHeight >= hEff) {
    alerts.push({
      id: "lt-hx",
      level: "danger",
      title: "被保护物高度 hx ≥ 接闪杆有效高度",
      detail: `hx (${input.targetHeight} m) 已超出有效保护高度 ${hEff} m，处于滚球保护包络之外，rx = 0 m。`,
    });
  } else if (input.mode === "double" && b0 <= 0) {
    alerts.push({
      id: "lt-spacing",
      level: "warn",
      title: "双杆间距 D 过大，联合保护宽度失效",
      detail: `半间距 D/2 (${(input.rodSpacing / 2).toFixed(1)} m) 已大于单杆保护半径 rx (${rx.toFixed(2)} m)，两杆间在 hx 高度无法形成连续保护。`,
    });
  } else {
    alerts.push({
      id: "lt-ok",
      level: "ok",
      title: "滚球保护范围有效",
      detail: `地面保护半径 r0 = ${r0.toFixed(2)} m，hx = ${input.targetHeight} m 高度保护半径 rx = ${rx.toFixed(2)} m${input.mode === "double" ? `，联合最小保护宽度 bx = ${b0.toFixed(2)} m` : ""}。`,
    });
  }

  return { hr, hEff, clamped, r0, rx, b0, h0, alerts };
}

export interface SteelSectionSample {
  readonly code: string;
  readonly series: "HW" | "HM" | "HN" | "槽钢" | "角钢";
  readonly h: number;
  readonly b: number;
  readonly t1: number;
  readonly t2: number;
  readonly areaCm2: number;
  readonly weightKgM: number;
  readonly ixCm4: number;
  readonly wxCm3: number;
  readonly ixRadiusCm: number;
}

// PROTOTYPE ONLY — 代表性原型样例行；实际落库前须对照 GB/T 11263-2017 与 GB/T 706-2016 正版原文全量核验。
export const SAMPLE_STEEL_SECTIONS: readonly SteelSectionSample[] = [
  { code: "HW 150×150×7×10", series: "HW", h: 150, b: 150, t1: 7, t2: 10, areaCm2: 40.14, weightKgM: 31.5, ixCm4: 1640, wxCm3: 219, ixRadiusCm: 6.39 },
  { code: "HW 200×200×8×12", series: "HW", h: 200, b: 200, t1: 8, t2: 12, areaCm2: 63.53, weightKgM: 49.9, ixCm4: 4720, wxCm3: 472, ixRadiusCm: 8.62 },
  { code: "HW 250×250×9×14", series: "HW", h: 250, b: 250, t1: 9, t2: 14, areaCm2: 92.18, weightKgM: 72.4, ixCm4: 10800, wxCm3: 867, ixRadiusCm: 10.8 },
  { code: "HM 244×175×7×11", series: "HM", h: 244, b: 175, t1: 7, t2: 11, areaCm2: 56.24, weightKgM: 44.1, ixCm4: 6120, wxCm3: 502, ixRadiusCm: 10.4 },
  { code: "HM 294×200×8×12", series: "HM", h: 294, b: 200, t1: 8, t2: 12, areaCm2: 72.38, weightKgM: 56.8, ixCm4: 11300, wxCm3: 771, ixRadiusCm: 12.5 },
  { code: "HN 250×125×6×9", series: "HN", h: 250, b: 125, t1: 6, t2: 9, areaCm2: 37.66, weightKgM: 29.6, ixCm4: 4050, wxCm3: 324, ixRadiusCm: 10.4 },
  { code: "HN 300×150×6.5×9", series: "HN", h: 300, b: 150, t1: 6.5, t2: 9, areaCm2: 46.78, weightKgM: 36.7, ixCm4: 7210, wxCm3: 481, ixRadiusCm: 12.4 },
  { code: "HN 400×200×8×13", series: "HN", h: 400, b: 200, t1: 8, t2: 13, areaCm2: 84.12, weightKgM: 66.0, ixCm4: 23700, wxCm3: 1190, ixRadiusCm: 16.8 },
  { code: "[20a 热轧槽钢", series: "槽钢", h: 200, b: 73, t1: 7, t2: 11, areaCm2: 28.83, weightKgM: 22.63, ixCm4: 1780, wxCm3: 178, ixRadiusCm: 7.86 },
  { code: "∠100×100×10", series: "角钢", h: 100, b: 100, t1: 10, t2: 10, areaCm2: 19.26, weightKgM: 15.12, ixCm4: 179, wxCm3: 24.9, ixRadiusCm: 3.05 },
];

export interface BeamRcInput {
  presetId: string;
  supportType: "simply-supported" | "cantilever";
  spanM: number;
  qKnM: number;
  bMm: number;
  hMm: number;
  concreteGrade: "C25" | "C30" | "C35" | "C40";
  rebarGrade: "HRB400" | "HRB500";
}

export const BEAM_RC_PRESETS: readonly {
  id: string;
  label: string;
  tag: string;
  value: BeamRcInput;
}[] = [
  {
    id: "office-ss",
    label: "办公楼简支梁 6.0m",
    tag: "C30 / HRB400 · 250×550",
    value: {
      presetId: "office-ss",
      supportType: "simply-supported",
      spanM: 6.0,
      qKnM: 28,
      bMm: 250,
      hMm: 550,
      concreteGrade: "C30",
      rebarGrade: "HRB400",
    },
  },
  {
    id: "cantilever-24",
    label: "悬挑梁 2.4m 工况",
    tag: "C35 / HRB400 · 250×500",
    value: {
      presetId: "cantilever-24",
      supportType: "cantilever",
      spanM: 2.4,
      qKnM: 26,
      bMm: 250,
      hMm: 500,
      concreteGrade: "C35",
      rebarGrade: "HRB400",
    },
  },
  {
    id: "over-reinforced",
    label: "受弯超筋红线阻断示例",
    tag: "ξ > ξb · 停止单筋输出",
    value: {
      presetId: "over-reinforced",
      supportType: "simply-supported",
      spanM: 7.5,
      qKnM: 58,
      bMm: 250,
      hMm: 450,
      concreteGrade: "C30",
      rebarGrade: "HRB400",
    },
  },
];

const FC_MAP: Record<BeamRcInput["concreteGrade"], { fc: number; ft: number; ec: number }> = {
  C25: { fc: 11.9, ft: 1.27, ec: 28000 },
  C30: { fc: 14.3, ft: 1.43, ec: 30000 },
  C35: { fc: 16.7, ft: 1.57, ec: 31500 },
  C40: { fc: 19.1, ft: 1.71, ec: 32500 },
};

export function evalBeamRc(input: BeamRcInput) {
  const { fc, ft, ec } = FC_MAP[input.concreteGrade];
  const fy = input.rebarGrade === "HRB400" ? 360 : 435;
  const xiB = input.rebarGrade === "HRB400" ? 0.518 : 0.482;

  const l = Math.max(input.spanM, 0.5);
  const mMax =
    input.supportType === "simply-supported"
      ? (input.qKnM * l * l) / 8
      : (input.qKnM * l * l) / 2;
  const vMax =
    input.supportType === "simply-supported"
      ? (input.qKnM * l) / 2
      : input.qKnM * l;

  const h0 = Math.max(input.hMm - 40, 120);
  const inertiaMm4 = (input.bMm * Math.pow(input.hMm, 3)) / 12;
  const lMm = l * 1000;
  // 简化线弹性参考挠度（仅作原型状态示意，实际工具区分准永久刚度 B）
  const deflectionMm =
    input.supportType === "simply-supported"
      ? (5 * input.qKnM * Math.pow(lMm, 4)) / (384 * ec * inertiaMm4)
      : (input.qKnM * Math.pow(lMm, 4)) / (8 * ec * inertiaMm4);
  const deflectionRatio = lMm / Math.max(deflectionMm, 0.01);

  const alphaS = (mMax * 1e6) / (1.0 * fc * input.bMm * h0 * h0);
  const alphaSMax = xiB * (1 - 0.5 * xiB);
  const overReinforced = alphaS > alphaSMax;
  const xi = overReinforced ? xiB + 0.08 : 1 - Math.sqrt(Math.max(0, 1 - 2 * alphaS));
  const asCalc = overReinforced
    ? null
    : (1.0 * fc * input.bMm * h0 * xi) / fy;
  const rhoMin = Math.max(0.002, (0.45 * ft) / fy);
  const asMin = rhoMin * input.bMm * input.hMm;
  const asFinal = asCalc !== null ? Math.max(asCalc, asMin) : null;
  const underMin = asCalc !== null && asCalc < asMin;

  const alerts: PrototypeAlert[] = [];
  if (input.rebarGrade === "HRB500" && input.concreteGrade === "C25") {
    alerts.push({
      id: "rc-grade-redline",
      level: "danger",
      title: "500 MPa 级钢筋配低于 C30 混凝土（红线阻断）",
      detail: "按 GB/T 50010 与通用规范要求，HRB500 级受力纵筋不宜配置于低于 C30 的混凝土构件中。",
    });
  }
  if (overReinforced) {
    alerts.push({
      id: "rc-over",
      level: "danger",
      title: "受弯超筋阻断（ξ > ξb）",
      detail: `αs = ${alphaS.toFixed(3)} > αs,max = ${alphaSMax.toFixed(3)}（ξb = ${xiB}）。已停止输出单筋“可用配筋”，请增大截面高度 h、提高混凝土等级或按双筋配置。`,
    });
  } else if (underMin) {
    alerts.push({
      id: "rc-min",
      level: "warn",
      title: "按最小配筋率 ρmin 兜底",
      detail: `计算配筋 ${asCalc?.toFixed(0)} mm² 低于 ρmin = ${(rhoMin * 100).toFixed(2)}%，已自动取下限 As,min = ${asMin.toFixed(0)} mm²。`,
    });
  } else {
    alerts.push({
      id: "rc-ok",
      level: "ok",
      title: "受弯适筋且截面校核通过",
      detail: `相对受压区高度 ξ = ${xi.toFixed(3)} ≤ ξb (${xiB})，控制弯矩 M = ${mMax.toFixed(1)} kN·m，所需纵筋 As = ${asFinal?.toFixed(0)} mm²。`,
    });
  }

  return {
    fc,
    fy,
    xiB,
    h0,
    mMax,
    vMax,
    deflectionMm,
    deflectionRatio,
    xi,
    asCalc,
    asMin,
    asFinal,
    overReinforced,
    alerts,
  };
}

export interface ToolSvgPlanRow {
  readonly category: "electrical" | "structural";
  readonly slug: string;
  readonly title: string;
  readonly visualMode: "SVG + 对照表" | "纯结构化表 / 指标条";
  readonly reason: string;
}

export const SVG_MATRIX_PLAN: readonly ToolSvgPlanRow[] = [
  // electrical (12): 4 SVG + 8 table/meter
  { category: "electrical", slug: "power-load-classification", title: "供配电负荷分级与电源配置校核", visualMode: "纯结构化表 / 指标条", reason: "规则校核矩阵与 ATS/柴发时限核查清单，表格最清晰" },
  { category: "electrical", slug: "binomial-demand-load", title: "二项式法与变电所总负荷估算", visualMode: "纯结构化表 / 指标条", reason: "多设备组动态行表 + 补偿前后功率因数对比条" },
  { category: "electrical", slug: "transformer-sizing-loss", title: "配电变压器选型与损耗对比", visualMode: "纯结构化表 / 指标条", reason: "常态/N-1 负载率进度条 + S13/S20/SCB14 损耗对比表" },
  { category: "electrical", slug: "short-circuit-current", title: "10kV/0.4kV 短路电流标幺值估算", visualMode: "SVG + 对照表", reason: "供配电单线等效阻抗与 F1/F2 故障节点标注图，直观呈现电抗占比" },
  { category: "electrical", slug: "lv-earth-fault-loop", title: "0.4kV 单相接地故障与灵敏度校验", visualMode: "SVG + 对照表", reason: "TN/TT 相-PE 返回路径示意图，标示 Zs 与灵敏度比值红线" },
  { category: "electrical", slug: "thermal-stability-sizing", title: "电缆与母线热稳定最小截面校验", visualMode: "纯结构化表 / 指标条", reason: "Smin 向上归整邻档标称截面表与 C 值/t≤5s 免校验判定卡" },
  { category: "electrical", slug: "ups-eps-sizing", title: "UPS/EPS 容量选型与冗余校核", visualMode: "纯结构化表 / 指标条", reason: "N+1/双总线负载率进度条与冲击过载裕度指标卡" },
  { category: "electrical", slug: "battery-backup-sizing", title: "蓄电池组容量与后备时间估算", visualMode: "纯结构化表 / 指标条", reason: "串并联组数与 Kt/老化修正明细表，无空间几何信息" },
  { category: "electrical", slug: "diesel-generator-sizing", title: "柴油发电机容量与启动压降校核", visualMode: "纯结构化表 / 指标条", reason: "稳态容量 vs 压降反算容量对比条与 Δu%（20%/25%）阈值标尺" },
  { category: "electrical", slug: "lightning-rolling-sphere", title: "建筑物防雷分类与滚球法保护范围", visualMode: "SVG + 对照表", reason: "滚球半径 hr、接闪杆 h 与保护包络 rx/b0 剖面动态图形高度直观" },
  { category: "electrical", slug: "grounding-resistance", title: "接地极与复合接地网阻值估算", visualMode: "SVG + 对照表", reason: "单垂直接地极/多极并联/闭合复合网几何轮廓示意图" },
  { category: "electrical", slug: "harmonic-reactor-filter", title: "谐波限值校核与串联电抗率选型", visualMode: "纯结构化表 / 指标条", reason: "2–13 次谐波注入限值表 + 调谐频率 fr 与电容端电压抬升卡" },
  // structural (13): 7 SVG (含反应谱四段曲线) + 6 table/meter
  { category: "structural", slug: "concrete-rebar-properties", title: "混凝土与钢筋设计指标速查", visualMode: "纯结构化表 / 指标条", reason: "设计强度矩阵表 + 并筋根数/直径面积换算表" },
  { category: "structural", slug: "steel-section-catalog", title: "热轧型钢截面特性与选型速查", visualMode: "SVG + 对照表", reason: "全宽型钢筛选对照表 + 选中行截面 h/b/t1/t2 几何标注 SVG" },
  { category: "structural", slug: "rebar-anchorage-lap", title: "平法钢筋锚固、搭接与保护层计算", visualMode: "纯结构化表 / 指标条", reason: "la/laE/ll/llE 分级表与最小保护层修正标尺" },
  { category: "structural", slug: "section-geometry-properties", title: "组合与薄壁截面几何特性计算", visualMode: "SVG + 对照表", reason: "工/T/箱/组合矩形外廓尺寸与形心轴 yc 实时轮廓标注" },
  { category: "structural", slug: "single-span-beam-solver", title: "单跨梁内力、反力与挠度校核", visualMode: "SVG + 对照表", reason: "梁支座荷载简图 + M(x)/V(x) 内力包络曲线" },
  { category: "structural", slug: "rc-beam-flexural-shear", title: "混凝土矩形梁受弯配筋与受剪估算", visualMode: "SVG + 对照表", reason: "b×h 截面受压区 ξh0 与纵筋/箍筋剖面示意 + ξ/ξb 比例条" },
  { category: "structural", slug: "rc-column-axial-check", title: "混凝土柱轴压承载力与配筋估算", visualMode: "SVG + 对照表", reason: "柱截面配筋轮廓与 l0 轴压稳定示意 + 轴压比进度条" },
  { category: "structural", slug: "steel-member-stability", title: "钢结构轴压稳定与拉杆强度校核", visualMode: "纯结构化表 / 指标条", reason: "x/y 轴正则化长细比 λn 与 φ 稳定系数比选对比条" },
  { category: "structural", slug: "steel-connection-bolt-weld", title: "高强螺栓与角焊缝连接承载力估算", visualMode: "纯结构化表 / 指标条", reason: "螺栓抗剪/承压与角焊缝应力比进度条 + 构造间距核对表" },
  { category: "structural", slug: "load-combination-calculator", title: "结构荷载效应组合与活荷载底线校核", visualMode: "纯结构化表 / 指标条", reason: "基本/抗震/标准/准永久多工况分项明细表与控制包络高亮" },
  { category: "structural", slug: "wind-snow-load", title: "建筑风荷载与屋面雪荷载基准估算", visualMode: "纯结构化表 / 指标条", reason: "μz 高度系数分段表与主结构/围护结构组合参数卡" },
  { category: "structural", slug: "seismic-response-spectrum", title: "抗震反应谱与水平地震参数计算", visualMode: "SVG + 对照表", reason: "四段水平地震影响系数曲线 α(T) + 当前周期 T 落点标注" },
  { category: "structural", slug: "isolated-foundation-sizing", title: "柱下独立基础基底面积与冲切估算", visualMode: "SVG + 对照表", reason: "基底梯形/脱空应力分布 + 45°冲切锥体净反力剖面图" },
];
