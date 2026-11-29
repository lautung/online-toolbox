"use client";

import { CheckCircle, ShieldWarning, Warning } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { CopyButton, ToolError, ToolLabel } from "../tools/shared";
import {
  AMBIENT_OPTIONS,
  CABLE_PRESETS,
  CIRCUIT_OPTIONS,
  evaluateCablePrototype,
  STANDARD_SIZES,
  WIRING_ROI_SPECS,
  type CableInputState,
  type PrototypeBench,
  type WiringRoiSpec,
} from "./electrician-prototype-data";
import styles from "./electrician-prototype.module.css";
import {
  DualSwitchInteractiveSvg,
  GroundingSystemSvg,
  StarDeltaSchematicSvg,
} from "./svg-diagrams";

/**
 * 方案 C：面向高频算料/审图用户。
 * 场景 1 采用「窄控制边栏 (286px) + 邻近三档/全档比选决策矩阵（N-1 超载 / N 推荐 / N+1 扩容裕度）」；
 * 场景 2 直接按工具逐一并排展示「轻量 SVG vs 纯结构化表」投入产出比（ROI）评审蓝图。
 */
export function VariantC() {
  const [bench, setBench] = useState<PrototypeBench>("calc");
  const [presetId, setPresetId] = useState<string>(CABLE_PRESETS[2].id);
  const [showFullTable, setShowFullTable] = useState(false);
  const [input, setInput] = useState<CableInputState>({
    mode: CABLE_PRESETS[2].mode,
    phase: CABLE_PRESETS[2].phase,
    currentA: CABLE_PRESETS[2].currentA,
    sizeMm2: CABLE_PRESETS[2].sizeMm2,
    material: CABLE_PRESETS[2].material,
    insulation: CABLE_PRESETS[2].insulation,
    method: CABLE_PRESETS[2].method,
    ambientC: CABLE_PRESETS[2].ambientC,
    circuits: CABLE_PRESETS[2].circuits,
    curve: CABLE_PRESETS[2].curve,
    needsRcd30mA: CABLE_PRESETS[2].needsRcd30mA,
    showLegacy25C: false,
  });

  // 场景 2：逐工具 ROI 对比
  const [roiId, setRoiId] = useState<WiringRoiSpec["id"]>("two-way-switch");
  const [s1Top, setS1Top] = useState(true);
  const [s2Top, setS2Top] = useState(true);
  const [motorStage, setMotorStage] = useState<"star" | "delta">("star");
  const [groundSys, setGroundSys] = useState<"TN-S" | "TN-C-S" | "TT">("TN-C-S");

  const result = useMemo(() => evaluateCablePrototype(input), [input]);
  const rowsToDisplay = showFullTable ? result.allRows : result.comparisonRows;
  const activeRoi = WIRING_ROI_SPECS.find((s) => s.id === roiId) ?? WIRING_ROI_SPECS[0];

  const applyPreset = (id: string) => {
    const preset = CABLE_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setPresetId(id);
    setInput((prev) => ({
      ...prev,
      mode: preset.mode,
      phase: preset.phase,
      currentA: preset.currentA,
      sizeMm2: preset.sizeMm2,
      material: preset.material,
      insulation: preset.insulation,
      method: preset.method,
      ambientC: preset.ambientC,
      circuits: preset.circuits,
      curve: preset.curve,
      needsRcd30mA: preset.needsRcd30mA,
    }));
  };

  const copySummary = useMemo(() => {
    return result.comparisonRows
      .map(
        (r) =>
          `${r.sizeMm2}mm² | Itab=${r.iTab ?? "—"}A | Iz=${r.iZ ?? "—"}A | 空开=${r.suggestedIn ? `${input.curve}${r.suggestedIn}` : "—"} | ${r.statusLabel}`,
      )
      .join("\n");
  }, [input.curve, result.comparisonRows]);

  return (
    <div>
      <div className={styles.benchHeader}>
        <div className={styles.benchTabs} role="tablist" aria-label="原型验证场景">
          <button
            aria-selected={bench === "calc"}
            className={`${styles.benchTab} ${bench === "calc" ? styles.benchTabActive : ""}`}
            onClick={() => setBench("calc")}
            role="tab"
            type="button"
          >
            场景 1：窄控边栏 + 邻近档位比选矩阵
          </button>
          <button
            aria-selected={bench === "diagram"}
            className={`${styles.benchTab} ${bench === "diagram" ? styles.benchTabActive : ""}`}
            onClick={() => setBench("diagram")}
            role="tab"
            type="button"
          >
            场景 2：SVG vs 结构化表 ROI 决策蓝图
          </button>
        </div>
        <span className={styles.variantIdea}>
          方案 C 检验：三档比选（低一档/推荐/高一档）+ 逐工具 ROI 分层
        </span>
      </div>

      {bench === "calc" ? (
        <div className={styles.variantCShell}>
          {/* 左侧窄控制栏：默认只露高频 5 项，温度/并列收在高级折叠内 */}
          <aside className="tool-panel">
            <h3>快速配置</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div>
                <ToolLabel htmlFor="vc-preset">常见设备预设</ToolLabel>
                <select
                  className="tool-select"
                  id="vc-preset"
                  onChange={(e) => applyPreset(e.target.value)}
                  value={presetId}
                >
                  {CABLE_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label} ({p.tag})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <ToolLabel htmlFor="vc-ib">计算电流 Ib (A)</ToolLabel>
                <input
                  className="tool-input"
                  id="vc-ib"
                  onChange={(e) => setInput((p) => ({ ...p, currentA: Number(e.target.value) || 0 }))}
                  step={0.5}
                  type="number"
                  value={input.currentA}
                />
              </div>

              <div>
                <ToolLabel>相制 / 导体 / 绝缘</ToolLabel>
                <div className={styles.segmentedRow} style={{ marginBottom: 6 }}>
                  <button
                    className={`${styles.segButton} ${input.phase === "three" ? styles.segButtonActive : ""}`}
                    onClick={() => setInput((p) => ({ ...p, phase: "three" }))}
                    type="button"
                  >
                    三相 380V
                  </button>
                  <button
                    className={`${styles.segButton} ${input.phase === "single" ? styles.segButtonActive : ""}`}
                    onClick={() => setInput((p) => ({ ...p, phase: "single" }))}
                    type="button"
                  >
                    单相 220V
                  </button>
                </div>
                <div className={styles.segmentedRow}>
                  <button
                    className={`${styles.segButton} ${input.material === "copper" ? styles.segButtonActive : ""}`}
                    onClick={() => setInput((p) => ({ ...p, material: "copper" }))}
                    type="button"
                  >
                    铜芯
                  </button>
                  <button
                    className={`${styles.segButton} ${input.material === "aluminum" ? styles.segButtonActive : ""}`}
                    onClick={() => setInput((p) => ({ ...p, material: "aluminum" }))}
                    type="button"
                  >
                    铝芯
                  </button>
                  <button
                    className={`${styles.segButton} ${input.insulation === "pvc" ? styles.segButtonActive : ""}`}
                    onClick={() => setInput((p) => ({ ...p, insulation: "pvc" }))}
                    type="button"
                  >
                    PVC
                  </button>
                  <button
                    className={`${styles.segButton} ${input.insulation === "xlpe" ? styles.segButtonActive : ""}`}
                    onClick={() => setInput((p) => ({ ...p, insulation: "xlpe" }))}
                    type="button"
                  >
                    XLPE
                  </button>
                </div>
              </div>

              <div>
                <ToolLabel htmlFor="vc-method">敷设方式</ToolLabel>
                <select
                  className="tool-select"
                  id="vc-method"
                  onChange={(e) => setInput((p) => ({ ...p, method: e.target.value as CableInputState["method"] }))}
                  value={input.method}
                >
                  <option value="B1">B1 穿管/封闭线槽</option>
                  <option value="C">C 明敷/无孔托盘</option>
                  <option value="E">E 有孔桥架/空气</option>
                </select>
              </div>

              <details className={styles.detailsBlock} style={{ marginTop: 2 }}>
                <summary>高级修正与模式（k1={result.k1} · k2={result.k2}）</summary>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
                  <div>
                    <ToolLabel htmlFor="vc-mode">查算模式</ToolLabel>
                    <select
                      className="tool-select"
                      id="vc-mode"
                      onChange={(e) => setInput((p) => ({ ...p, mode: e.target.value as CableInputState["mode"] }))}
                      value={input.mode}
                    >
                      <option value="by-current">按计算电流选型</option>
                      <option value="by-size">指定标称截面校核</option>
                    </select>
                  </div>
                  {input.mode === "by-size" && (
                    <div>
                      <ToolLabel htmlFor="vc-size">指定截面 (mm²)</ToolLabel>
                      <select
                        className="tool-select"
                        id="vc-size"
                        onChange={(e) => setInput((p) => ({ ...p, sizeMm2: Number(e.target.value) }))}
                        value={input.sizeMm2}
                      >
                        {STANDARD_SIZES.map((s) => (
                          <option key={s} value={s}>
                            {s} mm²
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  <div>
                    <ToolLabel htmlFor="vc-temp">环境温度 / 并列回路</ToolLabel>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                      <select
                        aria-label="环境温度"
                        className="tool-select"
                        id="vc-temp"
                        onChange={(e) => setInput((p) => ({ ...p, ambientC: Number(e.target.value) }))}
                        value={input.ambientC}
                      >
                        {AMBIENT_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}°C
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="并列回路"
                        className="tool-select"
                        onChange={(e) => setInput((p) => ({ ...p, circuits: Number(e.target.value) }))}
                        value={input.circuits}
                      >
                        {CIRCUIT_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c} 回路
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                    <input
                      checked={input.showLegacy25C}
                      onChange={(e) => setInput((p) => ({ ...p, showLegacy25C: e.target.checked }))}
                      type="checkbox"
                    />
                    <span>列示 25°C 手册对照列</span>
                  </label>
                </div>
              </details>
            </div>
          </aside>

          {/* 右侧比选决策矩阵 */}
          <div className="tool-panel">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <h3 style={{ margin: 0 }}>
                {showFullTable ? "全规格比选矩阵 (1.5–240 mm²)" : "相邻三档比选矩阵（低一档 / 推荐 / 扩容裕度）"}
              </h3>
              <div style={{ display: "inline-flex", gap: 8 }}>
                <button
                  className={styles.segButton}
                  onClick={() => setShowFullTable((v) => !v)}
                  type="button"
                >
                  {showFullTable ? "收起至邻近 3 档" : "展开全部 15 档规格"}
                </button>
                <CopyButton text={copySummary} />
              </div>
            </div>

            {/* 顶部多级告警条 */}
            <div className={styles.alertStack} style={{ marginTop: 0, marginBottom: 12 }}>
              {result.alerts.map((a) =>
                a.level === "danger" ? (
                  <ToolError key={a.id}>
                    <strong>{a.title}：</strong>
                    {a.detail}
                  </ToolError>
                ) : (
                  <div className={`${styles.alertBox} ${a.level === "warn" ? styles.alertWarn : styles.alertOk}`} key={a.id}>
                    {a.level === "warn" ? <Warning size={15} /> : <CheckCircle size={15} />}
                    <div>
                      <strong>{a.title}：</strong>
                      {a.detail}
                    </div>
                  </div>
                ),
              )}
            </div>

            {/* 桌面端：完整比选表 */}
            <div className={`resource-table-wrap ${styles.matrixTableWrap}`}>
              <table className={styles.matrixTable}>
                <thead>
                  <tr>
                    <th>标称截面</th>
                    <th>30°C 基准 Itab</th>
                    <th>修正 Iz</th>
                    {input.showLegacy25C && <th>25°C 参考</th>}
                    <th>负载率 (Ib/Iz)</th>
                    <th>建议空开 In</th>
                    <th>合规判定</th>
                  </tr>
                </thead>
                <tbody>
                  {rowsToDisplay.map((row) => {
                    const isRec = row.status === "recommended" || (input.mode === "by-size" && row.sizeMm2 === input.sizeMm2);
                    const pct = Math.min(120, row.loadPct ?? 0);
                    const barColor =
                      row.status === "overload" || row.status === "al-prohibited" || row.status === "unlisted"
                        ? "#dc2626"
                        : (row.loadPct ?? 0) > 85
                          ? "#d97706"
                          : "#16a34a";

                    return (
                      <tr className={isRec ? styles.matrixRowRecommended : undefined} key={row.sizeMm2}>
                        <td>
                          <strong>{row.sizeMm2} mm²</strong>
                          <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{row.awgApprox}</div>
                        </td>
                        <td>{row.iTab !== null ? `${row.iTab} A` : "—"}</td>
                        <td><strong>{row.iZ !== null ? `${row.iZ} A` : "未列示"}</strong></td>
                        {input.showLegacy25C && <td>{row.legacy25C ? `${row.legacy25C} A` : "—"}</td>}
                        <td>
                          {row.loadPct !== null ? (
                            <>
                              <span className={styles.utilBarTrack}>
                                <span className={styles.utilBarFill} style={{ width: `${Math.min(100, pct)}%`, background: barColor }} />
                              </span>
                              <span>{row.loadPct}%</span>
                            </>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td>{row.suggestedIn ? `${input.curve}${row.suggestedIn} (${row.breakerType})` : "—"}</td>
                        <td>
                          <span style={{ color: barColor, fontWeight: 700 }}>{row.statusLabel}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* 移动端：自动转三张对比卡，避免表格横向溢出 */}
            <div className={styles.matrixCardsMobile}>
              {rowsToDisplay.map((row) => (
                <div
                  className={styles.heroResultCard}
                  key={row.sizeMm2}
                  style={{
                    padding: 12,
                    borderColor: row.status === "recommended" ? "#16a34a" : undefined,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong>
                      {row.sizeMm2} mm² ({row.awgApprox})
                    </strong>
                    <span style={{ fontSize: 11, fontWeight: 700, color: row.status === "recommended" ? "#16a34a" : "var(--text-soft)" }}>
                      {row.statusLabel}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 12, color: "var(--text-soft)" }}>
                    <span>Iz = {row.iZ ?? "未列示"} A</span>
                    <span>负载率 {row.loadPct ?? "—"}%</span>
                    <span>空开 {row.suggestedIn ? `${input.curve}${row.suggestedIn}` : "—"}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.safetyTemplateA}>
              <strong>安全提示（模板 A）：</strong>基于 <code>GB/T 16895.6-2014</code> 施工估算参考，长距离支线须另核电压降；全部运算在浏览器<strong>本地处理</strong>，施工须由<strong>持证电工</strong>核定。
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className={styles.safetyTemplateB}>
            <ShieldWarning size={20} style={{ flex: "0 0 auto", marginTop: 2 }} />
            <div>
              <strong>#43 问题 2 专项评审台（SVG 示意图 vs 结构化对照表 ROI 决策）：</strong>选中不同候选工具，横向对比左「轻量 SVG 方案」与右「纯结构化表方案」，拍板首期 12 个工具的可视化分层策略。
            </div>
          </div>

          <div className={styles.presetStrip}>
            {WIRING_ROI_SPECS.map((spec) => (
              <button
                className={`${styles.presetChip} ${roiId === spec.id ? styles.presetChipActive : ""}`}
                key={spec.id}
                onClick={() => setRoiId(spec.id)}
                type="button"
              >
                <strong>{spec.title}</strong>
                <span>{spec.recommendationLabel}</span>
              </button>
            ))}
          </div>

          <div className={styles.roiCompareSplit}>
            <div className="tool-panel">
              <h3>左：轻量 SVG 方案表达</h3>
              {roiId === "two-way-switch" && (
                <>
                  <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                    <button className={styles.segButton} onClick={() => setS1Top((v) => !v)} type="button">
                      切换 S1
                    </button>
                    <button className={styles.segButton} onClick={() => setS2Top((v) => !v)} type="button">
                      切换 S2
                    </button>
                  </div>
                  <DualSwitchInteractiveSvg
                    faultNeutralSwitched={false}
                    hasMid={false}
                    midCross={false}
                    onToggleMid={() => {}}
                    onToggleS1={() => setS1Top((v) => !v)}
                    onToggleS2={() => setS2Top((v) => !v)}
                    s1Top={s1Top}
                    s2Top={s2Top}
                  />
                </>
              )}
              {roiId === "star-delta" && (
                <>
                  <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                    <button
                      className={`${styles.segButton} ${motorStage === "star" ? styles.segButtonActive : ""}`}
                      onClick={() => setMotorStage("star")}
                      type="button"
                    >
                      Y 起动
                    </button>
                    <button
                      className={`${styles.segButton} ${motorStage === "delta" ? styles.segButtonActive : ""}`}
                      onClick={() => setMotorStage("delta")}
                      type="button"
                    >
                      Δ 运行
                    </button>
                  </div>
                  <StarDeltaSchematicSvg stage={motorStage} />
                </>
              )}
              {roiId === "grounding-color" && (
                <>
                  <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                    {(["TN-S", "TN-C-S", "TT"] as const).map((sys) => (
                      <button
                        className={`${styles.segButton} ${groundSys === sys ? styles.segButtonActive : ""}`}
                        key={sys}
                        onClick={() => setGroundSys(sys)}
                        type="button"
                      >
                        {sys}
                      </button>
                    ))}
                  </div>
                  <GroundingSystemSvg system={groundSys} />
                </>
              )}
              {roiId === "conduit-fill" && (
                <div className="tool-panel" style={{ background: "var(--surface)" }}>
                  <p style={{ marginTop: 0 }}>管材截面填充示意（仅需简单 CSS/进度条比例条即可表达，无需复杂向量接线图）：</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                        <strong>PVC 25 管 (内径 21.6 mm · 3 根 BV 4mm²)</strong>
                        <strong style={{ color: "#16a34a" }}>填充率 21.4% (≤40% 合规)</strong>
                      </div>
                      <div style={{ height: 12, marginTop: 6, background: "var(--surface-soft)", borderRadius: 99, overflow: "hidden" }}>
                        <div style={{ width: "21.4%", height: "100%", background: "#16a34a" }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                        <strong>PVC 20 管 (超载对比示例)</strong>
                        <strong style={{ color: "#dc2626" }}>填充率 46.8% (&gt;40% 告警)</strong>
                      </div>
                      <div style={{ height: 12, marginTop: 6, background: "var(--surface-soft)", borderRadius: 99, overflow: "hidden" }}>
                        <div style={{ width: "46.8%", height: "100%", background: "#dc2626" }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="tool-panel">
              <h3>右：纯结构化对照表表达</h3>
              <div className="resource-table-wrap" style={{ marginTop: 0 }}>
                <table className={styles.matrixTable}>
                  <thead>
                    <tr>
                      <th>维度</th>
                      <th>信息呈现形式</th>
                      <th>可读性</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roiId === "two-way-switch" && (
                      <>
                        <tr>
                          <td>S1 / S2 状态组合</td>
                          <td>上-上=亮 / 上-下=灭 / 下-上=灭 / 下-下=亮</td>
                          <td>需脑补路径</td>
                        </tr>
                        <tr>
                          <td>穿管导线数</td>
                          <td>S1↔S2 2根跳线 + L/N/PE</td>
                          <td>表格清晰</td>
                        </tr>
                      </>
                    )}
                    {roiId === "star-delta" && (
                      <>
                        <tr>
                          <td>热继电器整定</td>
                          <td>主线 1.0–1.05 IN vs 相内 0.58 IN</td>
                          <td>表+图互补</td>
                        </tr>
                        <tr>
                          <td>接触器规格</td>
                          <td>KM1/KM2 0.58 IN · KM3 0.33 IN</td>
                          <td>表格最清晰</td>
                        </tr>
                      </>
                    )}
                    {roiId === "grounding-color" && (
                      <>
                        <tr>
                          <td>相序色标</td>
                          <td>L1黄 / L2绿 / L3红 / N淡蓝 / PE黄绿</td>
                          <td>纯表秒查</td>
                        </tr>
                        <tr>
                          <td>接地电阻值</td>
                          <td>工作 ≤4 Ω / 重复 ≤10 Ω / 联合 ≤1 Ω</td>
                          <td>纯表秒查</td>
                        </tr>
                      </>
                    )}
                    {roiId === "conduit-fill" && (
                      <>
                        <tr>
                          <td>填充上限</td>
                          <td>导管 ≤40% · 电力桥架 ≤40% · 控制 ≤50%</td>
                          <td>纯表+条最优</td>
                        </tr>
                        <tr>
                          <td>强制规范红线</td>
                          <td>单根交流线严禁单独穿封闭钢管</td>
                          <td>告警条最直观</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className={styles.roiVerdictCard}>
            <strong>ROI 评估结论建议（{activeRoi.slug}）：</strong>
            <span className="tool-meta-chip" style={{ marginLeft: 6 }}>{activeRoi.recommendationLabel}</span>
            <div style={{ marginTop: 6 }}>
              开发投入：<strong>{activeRoi.devCost}</strong> · 防误接价值：<strong>{activeRoi.errorPreventionValue}</strong>
            </div>
            <div style={{ marginTop: 4, color: "var(--text-soft)" }}>{activeRoi.reason}</div>
          </div>
        </div>
      )}
    </div>
  );
}
