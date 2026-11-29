"use client";

import { ArrowRight, CheckCircle, ShieldWarning, Warning } from "@phosphor-icons/react";
import { ToolError } from "@/components/tools/shared";
import {
  SVG_MATRIX_PLAN,
  type BeamRcInput,
  type DemoTabId,
  type LightningInput,
  type PrototypeAlert,
  type ShortCircuitInput,
  type SteelSectionSample,
} from "./engineering-prototype-data";
import styles from "./engineering-prototype.module.css";

export interface EngineeringWorkbenchProps {
  readonly activeTab: DemoTabId;
  readonly scInput: ShortCircuitInput;
  readonly setScInput: (next: ShortCircuitInput) => void;
  readonly ltInput: LightningInput;
  readonly setLtInput: (next: LightningInput) => void;
  readonly steelSeries: string;
  readonly setSteelSeries: (series: string) => void;
  readonly steelSearch: string;
  readonly setSteelSearch: (q: string) => void;
  readonly minWx: number;
  readonly setMinWx: (wx: number) => void;
  readonly selectedSectionCode: string;
  readonly setSelectedSectionCode: (code: string) => void;
  readonly filteredSections: readonly SteelSectionSample[];
  readonly selectedSection: SteelSectionSample;
  readonly beamInput: BeamRcInput;
  readonly setBeamInput: (next: BeamRcInput) => void;
  readonly matrixFilter: "all" | "electrical" | "structural";
  readonly setMatrixFilter: (f: "all" | "electrical" | "structural") => void;
}

export function TierBBanner({ domain }: { domain: "electrical" | "structural" }) {
  return (
    <div className={styles.safetyBannerB} role="alert">
      <ShieldWarning aria-hidden="true" size={20} style={{ flexShrink: 0, marginTop: 1 }} />
      {domain === "electrical" ? (
        <div>
          <strong>Tier B-HV 强条与高压红线：</strong>
          严禁应急电源与备用电源并列运行；严禁借用或断开 PEN；共用接地电阻须取各系统最小值（<code>GB 55024-2022</code>），非电网潮流仿真或继保定值整定工具。
        </div>
      ) : (
        <div>
          <strong>Tier B-Struct 通用规范红线：</strong>
          严禁混用承载能力与正常使用<strong>极限状态</strong>分项系数（<code>GB 55001 / 55002 / 55008-2021</code>）；禁止已废止牌号（如 HRB335）与低于 C25 结构混凝土；本工具仅作构件级校核，不替代软件整体有限元分析。
        </div>
      )}
    </div>
  );
}

export function TierADisclaimer({ domain }: { domain: "electrical" | "structural" }) {
  return (
    <div className={styles.safetyDisclaimerA}>
      <strong>Tier A-Design 工程估算提示：</strong>
      <strong>工程估算与复核参考，不替代正式设计计算书及审图结论</strong>；输入与计算均在浏览器<strong>本地处理</strong>，不上传服务端；最终方案与选型须由
      {domain === "electrical"
        ? "注册电气工程师依据最新国标及厂家试验报告核定。"
        : "注册结构工程师依据最新国标及审图意见核定。"}
    </div>
  );
}

export function ProtoAlertStack({ alerts }: { alerts: readonly PrototypeAlert[] }) {
  if (alerts.length === 0) return null;
  return (
    <div className={styles.alertStack}>
      {alerts.map((alert) => {
        if (alert.level === "danger") {
          return (
            <ToolError key={alert.id}>
              <strong>{alert.title}：</strong>
              {alert.detail}
            </ToolError>
          );
        }
        const Icon = alert.level === "warn" ? Warning : CheckCircle;
        return (
          <div
            className={`${styles.alertBox} ${alert.level === "warn" ? styles.alertWarn : styles.alertOk}`}
            key={alert.id}
            role="status"
          >
            <Icon aria-hidden="true" size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>{alert.title}：</strong>
              {alert.detail}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function TierCStandardCard({ activeTab }: { activeTab: DemoTabId }) {
  const refs: Record<DemoTabId, { formula: string; clauses: readonly string[] }> = {
    "short-circuit": {
      formula: "I_k^(3) = c · U_j / (√3 · X_* · U_ref) · (S_j / U_j),  i_p = √2 · κ · I_k^(3)",
      clauses: [
        "GB/T 15544.1-2023（对称三相短路电流与电压系数 c=1.05）",
        "GB 50054-2011 / GB 50217-2018（母线动热稳定与单相接地配合）",
      ],
    },
    lightning: {
      formula: "r_x = √[h(2h_r - h)] - √[h_x(2h_r - h_x)]  (h ≤ h_r; 若 h > h_r 则取 h = h_r)",
      clauses: [
        "GB 50057-2010《建筑物防雷设计规范》附录 D 滚球法计算",
        "一类 h_r=30m · 二类 h_r=45m · 三类 h_r=60m",
      ],
    },
    "steel-catalog": {
      formula: "截面面积 A、惯性矩 I_x/I_y、截面模量 W_x 与回转半径 i_x 严格取自国标热轧系列数据表，禁止近似矩形拼接反推。",
      clauses: [
        "GB/T 11263-2017《热轧 H 型钢和剖分 T 型钢》（HW / HM / HN）",
        "GB/T 706-2016《热轧型钢》（工字钢 / 槽钢 / 等边角钢）",
      ],
    },
    "beam-rc": {
      formula: "α_s = M / (α_1 f_c b h_0²),  ξ = 1 - √(1 - 2α_s) ≤ ξ_b,  A_s = α_1 f_c b h_0 ξ / f_y ≥ ρ_min b h",
      clauses: [
        "GB 55008-2021《混凝土结构通用规范》（最低强度 C25、配筋与承载力底线）",
        "GB/T 50010-2010（2024 年版）《混凝土结构设计规范》",
      ],
    },
    "svg-matrix": {
      formula: "SVG 选型原则：存在几何剖面、拓扑节点、荷载/内力分布包络或曲线落点时采用轻量纯 JSX SVG；纯规则矩阵与数值对照表采用表格与进度条。",
      clauses: ["参照 #43 电工原型策略（3 SVG + 9 结构化表）扩展至电气 12 工具 + 结构 13 工具。"],
    },
  };
  const info = refs[activeTab];
  return (
    <details className={styles.detailsBlock} open={activeTab === "svg-matrix"}>
      <summary>Tier C：计算公式、前提假设与国标条款溯源（点击展开/收起）</summary>
      <div className={styles.detailsBody}>
        <div>
          <code>{info.formula}</code>
        </div>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {info.clauses.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function RelatedToolsDemo({ activeTab }: { activeTab: DemoTabId }) {
  const links: Record<DemoTabId, readonly string[]> = {
    "short-circuit": ["/tools/thermal-stability-sizing", "/tools/lv-earth-fault-loop"],
    lightning: ["/tools/grounding-resistance"],
    "steel-catalog": ["/tools/section-geometry-properties", "/tools/steel-member-stability"],
    "beam-rc": ["/tools/concrete-rebar-properties", "/tools/rebar-anchorage-lap"],
    "svg-matrix": [],
  };
  const items = links[activeTab];
  if (items.length === 0) return null;
  return (
    <div className={styles.relatedRow}>
      {items.map((href) => (
        <span className={styles.relatedChip} key={href}>
          无参互链：{href} <ArrowRight size={13} />
        </span>
      ))}
    </div>
  );
}

export function SvgMatrixView({
  filter,
  setFilter,
}: {
  filter: "all" | "electrical" | "structural";
  setFilter: (f: "all" | "electrical" | "structural") => void;
}) {
  const rows = SVG_MATRIX_PLAN.filter((r) => filter === "all" || r.category === filter);
  const svgCount = rows.filter((r) => r.visualMode === "SVG + 对照表").length;
  return (
    <div>
      <div className={styles.presetStrip} style={{ alignItems: "center", justifyContent: "space-between" }}>
        <div className={styles.tabStrip}>
          {(["all", "electrical", "structural"] as const).map((key) => (
            <button
              className={`${styles.tabButton} ${filter === key ? styles.tabButtonActive : ""}`}
              key={key}
              onClick={() => setFilter(key)}
              type="button"
            >
              {key === "all" ? "全部 25 个工具" : key === "electrical" ? "电气工程 (12)" : "结构工程 (13)"}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
          当前视图：<strong>{svgCount}</strong> 个配轻量纯 JSX SVG · <strong>{rows.length - svgCount}</strong> 个纯结构化表/指标条
        </span>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>分类</th>
              <th>工具 Slug</th>
              <th>中文标题</th>
              <th>可视化选型</th>
              <th>选型依据</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.slug}>
                <td>{row.category === "electrical" ? "电气工程" : "结构工程"}</td>
                <td>
                  <code>{row.slug}</code>
                </td>
                <td>{row.title}</td>
                <td>
                  <span
                    className={`${styles.badgePill} ${
                      row.visualMode === "SVG + 对照表" ? styles.badgeSvg : styles.badgeTable
                    }`}
                  >
                    {row.visualMode}
                  </span>
                </td>
                <td style={{ whiteSpace: "normal", minWidth: 240 }}>{row.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
