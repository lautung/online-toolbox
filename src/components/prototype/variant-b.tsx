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
  type CableInputState,
  type PrototypeBench,
} from "./electrician-prototype-data";
import styles from "./electrician-prototype.module.css";
import { DualSwitchInteractiveSvg, StarDeltaSchematicSvg } from "./svg-diagrams";

/**
 * 方案 B：放弃双栏卡片网格！
 * 采用「置顶吸顶结果条 + 拇指友好单列渐进表单 + 原地行内告警 + 精简图解 + 对照表优先」布局，
 * 重点检验移动端单手操作与“少做复杂交互 SVG、多用结构化表”的投入产出比。
 */
export function VariantB() {
  const [bench, setBench] = useState<PrototypeBench>("calc");
  const [presetId, setPresetId] = useState<string>(CABLE_PRESETS[1].id);
  const [input, setInput] = useState<CableInputState>({
    mode: CABLE_PRESETS[1].mode,
    phase: CABLE_PRESETS[1].phase,
    currentA: CABLE_PRESETS[1].currentA,
    sizeMm2: CABLE_PRESETS[1].sizeMm2,
    material: CABLE_PRESETS[1].material,
    insulation: CABLE_PRESETS[1].insulation,
    method: CABLE_PRESETS[1].method,
    ambientC: CABLE_PRESETS[1].ambientC,
    circuits: CABLE_PRESETS[1].circuits,
    curve: CABLE_PRESETS[1].curve,
    needsRcd30mA: CABLE_PRESETS[1].needsRcd30mA,
    showLegacy25C: false,
  });

  const [diagramMode, setDiagramMode] = useState<"star-delta" | "dual" | "grounding-table">("star-delta");
  const [motorStage, setMotorStage] = useState<"star" | "delta">("star");
  const [s1Top, setS1Top] = useState(true);
  const [s2Top, setS2Top] = useState(false);

  const result = useMemo(() => evaluateCablePrototype(input), [input]);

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

  const stickyClass =
    result.overallSeverity === "danger"
      ? styles.stickyDanger
      : result.overallSeverity === "warn"
        ? styles.stickyWarn
        : styles.stickyOk;

  const conductorAlerts = result.alerts.filter((a) => a.field === "conductor");
  const insulationAlerts = result.alerts.filter((a) => a.field === "insulation");
  const methodAlerts = result.alerts.filter((a) => a.field === "method");
  const breakerAndGeneralAlerts = result.alerts.filter(
    (a) => a.field === "breaker" || a.field === "general" || !a.field,
  );

  const copySummary = result.activeRow
    ? `${input.phase === "three" ? "380V 三相" : "220V 单相"} ${input.currentA}A -> 推荐 ${result.activeRow.sizeMm2} mm² (${input.material === "copper" ? "铜" : "铝"} ${input.insulation.toUpperCase()} ${input.method}), Iz=${result.activeRow.iZ ?? "未列示"}A, 空开=${result.activeRow.suggestedIn ? `${input.curve}${result.activeRow.suggestedIn}` : "待核"}`
    : "";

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
            场景 1：单列向导（吸顶结果 + 原地告警）
          </button>
          <button
            aria-selected={bench === "diagram"}
            className={`${styles.benchTab} ${bench === "diagram" ? styles.benchTabActive : ""}`}
            onClick={() => setBench("diagram")}
            role="tab"
            type="button"
          >
            场景 2：极简图解 + 结构化对照表派
          </button>
        </div>
        <span className={styles.variantIdea}>
          方案 B 检验：移动端零往返滚动 + 低成本图/表组合
        </span>
      </div>

      {bench === "calc" ? (
        <div className={styles.variantBFlow}>
          {/* 吸顶结果条：调下面任何选项，无需向上回滚就能看见核心答案 */}
          <div className={`${styles.stickyResultBar} ${stickyClass}`}>
            <div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                实时施工估算结论（{input.mode === "by-current" ? `按 ${input.currentA} A 选型` : `按 ${input.sizeMm2} mm² 校核`}）
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 2 }}>
                <strong style={{ fontSize: 22, color: result.overallSeverity === "danger" ? "#dc2626" : "#16a34a" }}>
                  {result.activeRow ? `${result.activeRow.sizeMm2} mm²` : "超限"}
                </strong>
                <span style={{ fontSize: 13, fontWeight: 600 }}>
                  Iz = {result.activeRow?.iZ ?? "规范未列示"} A
                </span>
                <span className="tool-meta-chip">
                  空开 {result.activeRow?.suggestedIn ? `${input.curve}${result.activeRow.suggestedIn}` : "—"}
                </span>
              </div>
            </div>
            <CopyButton text={copySummary} />
          </div>

          {/* 1. 场景快速导入 */}
          <div className="tool-panel">
            <ToolLabel htmlFor="vb-preset">1. 选一个常见设备（或自定义下方参数）</ToolLabel>
            <select
              className="tool-select"
              id="vb-preset"
              onChange={(e) => applyPreset(e.target.value)}
              value={presetId}
            >
              {CABLE_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}（{preset.tag}）— {preset.note}
                </option>
              ))}
            </select>
          </div>

          {/* 2. 电流/截面拇指微调 */}
          <div className="tool-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <ToolLabel>2. 负荷与相制</ToolLabel>
              <div style={{ display: "inline-flex", gap: 6 }}>
                <button
                  className={`${styles.segButton} ${input.mode === "by-current" ? styles.segButtonActive : ""}`}
                  onClick={() => setInput((p) => ({ ...p, mode: "by-current" }))}
                  type="button"
                >
                  算截面
                </button>
                <button
                  className={`${styles.segButton} ${input.mode === "by-size" ? styles.segButtonActive : ""}`}
                  onClick={() => setInput((p) => ({ ...p, mode: "by-size" }))}
                  type="button"
                >
                  查截面
                </button>
              </div>
            </div>

            <div className={styles.segmentedRow} style={{ marginBottom: 10 }}>
              <button
                className={`${styles.segButton} ${input.phase === "three" ? styles.segButtonActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, phase: "three" }))}
                type="button"
              >
                三相 380V (3载流)
              </button>
              <button
                className={`${styles.segButton} ${input.phase === "single" ? styles.segButtonActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, phase: "single" }))}
                type="button"
              >
                单相 220V (2载流)
              </button>
            </div>

            <ToolLabel htmlFor="vb-current">计算电流 Ib (A)</ToolLabel>
            <div className={styles.stepperRow}>
              <button
                aria-label="减少 5 A"
                className={styles.stepperBtn}
                onClick={() => setInput((p) => ({ ...p, currentA: Math.max(1, Number((p.currentA - 5).toFixed(1))) }))}
                type="button"
              >
                −5
              </button>
              <input
                className="tool-input"
                id="vb-current"
                inputMode="decimal"
                onChange={(e) => setInput((p) => ({ ...p, currentA: Number(e.target.value) || 0 }))}
                type="number"
                value={input.currentA}
              />
              <button
                aria-label="增加 5 A"
                className={styles.stepperBtn}
                onClick={() => setInput((p) => ({ ...p, currentA: Number((p.currentA + 5).toFixed(1)) }))}
                type="button"
              >
                +5
              </button>
            </div>

            {input.mode === "by-size" && (
              <div style={{ marginTop: 10 }}>
                <ToolLabel htmlFor="vb-size">指定标称截面</ToolLabel>
                <select
                  className="tool-select"
                  id="vb-size"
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
          </div>

          {/* 3. 导体与绝缘（带原地告警） */}
          <div className="tool-panel">
            <ToolLabel>3. 导体材质与绝缘（违规提示直接出现在此处）</ToolLabel>
            <div className={styles.segmentedRow} style={{ marginBottom: 8 }}>
              <button
                className={`${styles.segButton} ${input.material === "copper" ? styles.segButtonActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, material: "copper" }))}
                type="button"
              >
                铜芯导体
              </button>
              <button
                className={`${styles.segButton} ${input.material === "aluminum" ? styles.segButtonActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, material: "aluminum" }))}
                type="button"
              >
                铝芯导体 (≥10 mm²)
              </button>
            </div>
            {conductorAlerts.map((a) =>
              a.level === "danger" ? (
                <ToolError key={a.id}>
                  <strong>{a.title}：</strong>
                  {a.detail}
                </ToolError>
              ) : (
                <div className={`${styles.alertBox} ${styles.alertWarn}`} key={a.id} style={{ marginTop: 8 }}>
                  <Warning size={15} style={{ flex: "0 0 auto", marginTop: 2 }} />
                  <div>
                    <strong>{a.title}：</strong>
                    {a.detail}
                  </div>
                </div>
              ),
            )}

            <div className={styles.segmentedRow} style={{ marginTop: 10 }}>
              <button
                className={`${styles.segButton} ${input.insulation === "pvc" ? styles.segButtonActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, insulation: "pvc" }))}
                type="button"
              >
                PVC 70°C（BV/VV）
              </button>
              <button
                className={`${styles.segButton} ${input.insulation === "xlpe" ? styles.segButtonActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, insulation: "xlpe" }))}
                type="button"
              >
                XLPE 90°C（YJV/BYJ）
              </button>
            </div>
            {insulationAlerts.map((a) => (
              <div className={`${styles.alertBox} ${styles.alertWarn}`} key={a.id} style={{ marginTop: 8 }}>
                <Warning size={15} style={{ flex: "0 0 auto", marginTop: 2 }} />
                <div>
                  <strong>{a.title}：</strong>
                  {a.detail}
                </div>
              </div>
            ))}
          </div>

          {/* 4. 敷设方式带图文解释块 */}
          <div className="tool-panel">
            <ToolLabel>4. 敷设方式（选块内含场景说明，不必背代号）</ToolLabel>
            <div className={styles.tileGrid}>
              <button
                className={`${styles.descTile} ${input.method === "B1" ? styles.descTileActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, method: "B1" }))}
                type="button"
              >
                <strong>B1 穿管/暗敷</strong>
                <span>穿入 PVC/JDG/SC 管或封闭线槽内，散热受限</span>
              </button>
              <button
                className={`${styles.descTile} ${input.method === "C" ? styles.descTileActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, method: "C" }))}
                type="button"
              >
                <strong>C 沿墙明敷</strong>
                <span>电缆沿墙面卡钉明装或无孔封闭托盘敷设</span>
              </button>
              <button
                className={`${styles.descTile} ${input.method === "E" ? styles.descTileActive : ""}`}
                onClick={() => setInput((p) => ({ ...p, method: "E" }))}
                type="button"
              >
                <strong>E 有孔桥架</strong>
                <span>多芯电缆置于有孔金属桥架/梯架或空气中</span>
              </button>
            </div>

            {methodAlerts.map((a) =>
              a.level === "danger" ? (
                <ToolError key={a.id}>
                  <strong>{a.title}：</strong>
                  {a.detail}
                </ToolError>
              ) : (
                <div className={`${styles.alertBox} ${styles.alertWarn}`} key={a.id} style={{ marginTop: 8 }}>
                  <Warning size={15} style={{ flex: "0 0 auto", marginTop: 2 }} />
                  <div>
                    <strong>{a.title}：</strong>
                    {a.detail}
                  </div>
                </div>
              ),
            )}

            <div className="field-grid" style={{ marginTop: 12 }}>
              <div>
                <ToolLabel htmlFor="vb-temp">环境温度 (k1={result.k1})</ToolLabel>
                <select
                  className="tool-select"
                  id="vb-temp"
                  onChange={(e) => setInput((p) => ({ ...p, ambientC: Number(e.target.value) }))}
                  value={input.ambientC}
                >
                  {AMBIENT_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t} °C
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <ToolLabel htmlFor="vb-circuits">并列回路数 (k2={result.k2})</ToolLabel>
                <select
                  className="tool-select"
                  id="vb-circuits"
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
          </div>

          {/* 5. 空开与最终校验 */}
          <div className="tool-panel">
            <ToolLabel>5. 断路器曲线与漏电附加防护</ToolLabel>
            <div className={styles.segmentedRow}>
              {(["B", "C", "D"] as const).map((curve) => (
                <button
                  className={`${styles.segButton} ${input.curve === curve ? styles.segButtonActive : ""}`}
                  key={curve}
                  onClick={() => setInput((p) => ({ ...p, curve }))}
                  type="button"
                >
                  {curve} 型 ({curve === "B" ? "纯阻" : curve === "C" ? "常规" : "电机"})
                </button>
              ))}
            </div>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 10, fontSize: 12, cursor: "pointer" }}>
              <input
                checked={input.needsRcd30mA}
                onChange={(e) => setInput((p) => ({ ...p, needsRcd30mA: e.target.checked }))}
                type="checkbox"
              />
              <span>末端插座/潮湿回路（须配 ≤ 30 mA RCD）</span>
            </label>

            <div className={styles.alertStack}>
              {breakerAndGeneralAlerts.map((a) =>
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

            <div className={styles.safetyTemplateA}>
              <strong>安全提示（模板 A）：</strong>仅供前期<strong>施工估算</strong>参考，不作施工图或验收依据；须由<strong>持证电工</strong>现场核实，输入数据仅在浏览器<strong>本地处理</strong>。
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.variantBFlow}>
          <div className={styles.safetyTemplateB}>
            <ShieldWarning size={20} style={{ flex: "0 0 auto", marginTop: 2 }} />
            <div>
              <strong>高压触电危险与操作边界（模板 B）：</strong>方案 B 主张把开发重心放在「精简静态状态图 + 高密度结构化施工对照表」，避免为纯查表类工具编写高维护成本的 SVG 动画。
            </div>
          </div>

          <div className={styles.segmentedRow}>
            <button
              className={`${styles.segButton} ${diagramMode === "star-delta" ? styles.segButtonActive : ""}`}
              onClick={() => setDiagramMode("star-delta")}
              type="button"
            >
              星三角（2态简图 + 整定表）
            </button>
            <button
              className={`${styles.segButton} ${diagramMode === "dual" ? styles.segButtonActive : ""}`}
              onClick={() => setDiagramMode("dual")}
              type="button"
            >
              双控开关（极简图 + 线数表）
            </button>
            <button
              className={`${styles.segButton} ${diagramMode === "grounding-table" ? styles.segButtonActive : ""}`}
              onClick={() => setDiagramMode("grounding-table")}
              type="button"
            >
              线色接地（纯结构化表）
            </button>
          </div>

          {diagramMode === "star-delta" && (
            <div className="tool-panel">
              <div className={styles.segmentedRow} style={{ marginBottom: 10 }}>
                <button
                  className={`${styles.segButton} ${motorStage === "star" ? styles.segButtonActive : ""}`}
                  onClick={() => setMotorStage("star")}
                  type="button"
                >
                  起动阶段：Y 接
                </button>
                <button
                  className={`${styles.segButton} ${motorStage === "delta" ? styles.segButtonActive : ""}`}
                  onClick={() => setMotorStage("delta")}
                  type="button"
                >
                  运行阶段：Δ 接
                </button>
              </div>
              <StarDeltaSchematicSvg stage={motorStage} />
              <div className="resource-table-wrap">
                <table className="resource-table">
                  <thead>
                    <tr>
                      <th>器件</th>
                      <th>电流系数 (15 kW ≈ 30 A)</th>
                      <th>Y 起动状态</th>
                      <th>Δ 运行状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>KM1 主接触器</td>
                      <td>0.58 IN (≈ 17.4 A)</td>
                      <td>闭合</td>
                      <td>闭合</td>
                    </tr>
                    <tr>
                      <td>KM2 角接触器</td>
                      <td>0.58 IN (≈ 17.4 A)</td>
                      <td>断开（互锁）</td>
                      <td>闭合</td>
                    </tr>
                    <tr>
                      <td>KM3 星接触器</td>
                      <td>0.33 IN (≈ 9.9 A)</td>
                      <td>闭合</td>
                      <td>断开（互锁）</td>
                    </tr>
                    <tr>
                      <td>热继电器整定</td>
                      <td>主线 1.0–1.05 IN / 绕组内 0.58 IN</td>
                      <td colSpan={2}>安装位置不同整定值差 √3 倍，接错将拒动或误跳</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {diagramMode === "dual" && (
            <div className="tool-panel">
              <div className={styles.segmentedRow} style={{ marginBottom: 10 }}>
                <button className={styles.segButton} onClick={() => setS1Top((v) => !v)} type="button">
                  拨动 S1 ({s1Top ? "上触点" : "下触点"})
                </button>
                <button className={styles.segButton} onClick={() => setS2Top((v) => !v)} type="button">
                  拨动 S2 ({s2Top ? "上触点" : "下触点"})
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
            </div>
          )}

          {diagramMode === "grounding-table" && (
            <div className="tool-panel">
              <h3>证明无需 SVG：纯结构化国标对照表（零绘制成本，一屏直达）</h3>
              <div className="resource-table-wrap">
                <table className="resource-table">
                  <thead>
                    <tr>
                      <th>导体/系统</th>
                      <th>标准色标 / 规范值</th>
                      <th>核心施工禁令与校验</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>L1 / L2 / L3</td>
                      <td>黄 / 绿 / 红</td>
                      <td>相序一致，防三相电机反转</td>
                    </tr>
                    <tr>
                      <td>中性线 N</td>
                      <td>淡蓝色</td>
                      <td>严禁进入单极开关或与 PE 混接</td>
                    </tr>
                    <tr>
                      <td>保护导体 PE</td>
                      <td>黄绿双色</td>
                      <td>专色专用，严禁挪作相线/零线</td>
                    </tr>
                    <tr>
                      <td>TN-S / TN-C-S</td>
                      <td>工作接地 ≤4 Ω · 重复 ≤10 Ω</td>
                      <td>TN-C-S 在总等电位分开后 N/PE 严禁再合并</td>
                    </tr>
                    <tr>
                      <td>TT 系统</td>
                      <td>RA × Ia ≤ 50 V</td>
                      <td>用户侧独立接地极，必须加装 ≤30 mA RCD</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
