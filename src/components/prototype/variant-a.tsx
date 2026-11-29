"use client";

import { CheckCircle, Info, ShieldWarning, Warning } from "@phosphor-icons/react";
import Link from "next/link";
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
import {
  DualSwitchInteractiveSvg,
  GroundingSystemSvg,
  StarDeltaSchematicSvg,
} from "./svg-diagrams";

function AlertBanner({ level, title, detail }: { level: "ok" | "warn" | "danger"; title: string; detail: string }) {
  if (level === "danger") {
    return (
      <ToolError>
        <strong>{title}：</strong>
        {detail}
      </ToolError>
    );
  }
  const cls = level === "warn" ? styles.alertWarn : styles.alertOk;
  return (
    <div className={`${styles.alertBox} ${cls}`}>
      {level === "warn" ? <Warning size={16} style={{ flex: "0 0 auto", marginTop: 2 }} /> : <CheckCircle size={16} style={{ flex: "0 0 auto", marginTop: 2 }} />}
      <div>
        <strong>{title}：</strong>
        {detail}
      </div>
    </div>
  );
}

/**
 * 方案 A：延续全站经典 50/50 双栏结构（对照 ee-tools）+ 顶部快捷预设条 + 高交互矢量 SVG 仿真。
 */
export function VariantA() {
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

  // 场景 2 交互状态
  const [svgTarget, setSvgTarget] = useState<"dual" | "star-delta" | "grounding">("dual");
  const [s1Top, setS1Top] = useState(true);
  const [s2Top, setS2Top] = useState(true);
  const [hasMid, setHasMid] = useState(false);
  const [midCross, setMidCross] = useState(false);
  const [faultNeutral, setFaultNeutral] = useState(false);
  const [motorStage, setMotorStage] = useState<"star" | "delta">("star");
  const [groundSys, setGroundSys] = useState<"TN-S" | "TN-C-S" | "TT">("TN-S");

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

  const copySummary = useMemo(() => {
    const target = result.activeRow;
    if (!target) return "";
    return [
      `模式：${input.mode === "by-current" ? "按计算电流选标称截面" : "按标称截面查参考载流量"}`,
      `工况：${input.phase === "three" ? "三相 380V" : "单相 220V"} / ${input.material === "copper" ? "铜芯" : "铝芯"} ${input.insulation.toUpperCase()} / 敷设 ${input.method}`,
      `推荐标称截面：${target.sizeMm2} mm²（${target.awgApprox}）`,
      `修正后参考载流量 Iz：${target.iZ ?? "规范未列示"} A（k1=${result.k1} × k2=${result.k2}）`,
      `配合空开参考 In：${target.suggestedIn ? `${input.curve}${target.suggestedIn} (${target.breakerType})` : "需另行核定"}`,
      "免责声明：依据现行国家标准施工估算，不替代设计院施工图或持证电工现场实测。",
    ].join("\n");
  }, [input, result]);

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
            场景 1：多参数配电计算（载流量 + 空开配合）
          </button>
          <button
            aria-selected={bench === "diagram"}
            className={`${styles.benchTab} ${bench === "diagram" ? styles.benchTabActive : ""}`}
            onClick={() => setBench("diagram")}
            role="tab"
            type="button"
          >
            场景 2：接线/原理示意（全交互矢量 SVG 派）
          </button>
        </div>
        <span className={styles.variantIdea}>
          方案 A 检验：50/50 经典双栏 + 预设条 + 强交互 SVG
        </span>
      </div>

      {bench === "calc" ? (
        <div>
          <ToolLabel>常用设备/境界一键预设（点击即改全部工况）</ToolLabel>
          <div className={styles.presetStrip}>
            {CABLE_PRESETS.map((preset) => (
              <button
                className={`${styles.presetChip} ${presetId === preset.id ? styles.presetChipActive : ""}`}
                key={preset.id}
                onClick={() => applyPreset(preset.id)}
                type="button"
              >
                <strong>{preset.label}</strong>
                <span>{preset.tag}</span>
              </button>
            ))}
          </div>

          <div className="tool-workspace-grid">
            <div className="tool-panel">
              <h3>工况参数设置</h3>
              <div className="field-grid">
                <div>
                  <ToolLabel>计算方向</ToolLabel>
                  <div className={styles.segmentedRow}>
                    <button
                      className={`${styles.segButton} ${input.mode === "by-current" ? styles.segButtonActive : ""}`}
                      onClick={() => setInput((p) => ({ ...p, mode: "by-current" }))}
                      type="button"
                    >
                      按电流选截面
                    </button>
                    <button
                      className={`${styles.segButton} ${input.mode === "by-size" ? styles.segButtonActive : ""}`}
                      onClick={() => setInput((p) => ({ ...p, mode: "by-size" }))}
                      type="button"
                    >
                      按截面查载流
                    </button>
                  </div>
                </div>
                <div>
                  <ToolLabel>相制与电压</ToolLabel>
                  <div className={styles.segmentedRow}>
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
                </div>

                <div>
                  <ToolLabel htmlFor="va-ib">计算电流 Ib (A)</ToolLabel>
                  <input
                    className="tool-input"
                    id="va-ib"
                    inputMode="decimal"
                    min={0}
                    onChange={(e) => setInput((p) => ({ ...p, currentA: Number(e.target.value) || 0 }))}
                    step={0.5}
                    type="number"
                    value={input.currentA}
                  />
                </div>

                {input.mode === "by-size" ? (
                  <div>
                    <ToolLabel htmlFor="va-size">指定标称截面 (mm²)</ToolLabel>
                    <select
                      className="tool-select"
                      id="va-size"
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
                ) : (
                  <div>
                    <ToolLabel>脱扣曲线（配合空开）</ToolLabel>
                    <div className={styles.segmentedRow}>
                      {(["B", "C", "D"] as const).map((curve) => (
                        <button
                          className={`${styles.segButton} ${input.curve === curve ? styles.segButtonActive : ""}`}
                          key={curve}
                          onClick={() => setInput((p) => ({ ...p, curve }))}
                          type="button"
                        >
                          {curve} 型
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <ToolLabel>导体材质</ToolLabel>
                  <div className={styles.segmentedRow}>
                    <button
                      className={`${styles.segButton} ${input.material === "copper" ? styles.segButtonActive : ""}`}
                      onClick={() => setInput((p) => ({ ...p, material: "copper" }))}
                      type="button"
                    >
                      铜芯 (Cu)
                    </button>
                    <button
                      className={`${styles.segButton} ${input.material === "aluminum" ? styles.segButtonActive : ""}`}
                      onClick={() => setInput((p) => ({ ...p, material: "aluminum" }))}
                      type="button"
                    >
                      铝芯 (Al)
                    </button>
                  </div>
                </div>

                <div>
                  <ToolLabel>绝缘耐温等级</ToolLabel>
                  <div className={styles.segmentedRow}>
                    <button
                      className={`${styles.segButton} ${input.insulation === "pvc" ? styles.segButtonActive : ""}`}
                      onClick={() => setInput((p) => ({ ...p, insulation: "pvc" }))}
                      type="button"
                    >
                      PVC 70°C
                    </button>
                    <button
                      className={`${styles.segButton} ${input.insulation === "xlpe" ? styles.segButtonActive : ""}`}
                      onClick={() => setInput((p) => ({ ...p, insulation: "xlpe" }))}
                      type="button"
                    >
                      XLPE 90°C
                    </button>
                  </div>
                </div>

                <div>
                  <ToolLabel htmlFor="va-method">敷设方式 (GB/T 16895.6)</ToolLabel>
                  <select
                    className="tool-select"
                    id="va-method"
                    onChange={(e) => setInput((p) => ({ ...p, method: e.target.value as CableInputState["method"] }))}
                    value={input.method}
                  >
                    <option value="B1">B1 穿导管/封闭线槽</option>
                    <option value="C">C 沿墙明敷/无孔托盘</option>
                    <option value="E">E 有孔桥架/空气自由敷设</option>
                  </select>
                </div>

                <div>
                  <ToolLabel htmlFor="va-temp">环境温度与并列回路</ToolLabel>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <select
                      aria-label="环境温度"
                      className="tool-select"
                      id="va-temp"
                      onChange={(e) => setInput((p) => ({ ...p, ambientC: Number(e.target.value) }))}
                      value={input.ambientC}
                    >
                      {AMBIENT_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t} °C
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="并列回路数"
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
              </div>

              <div className="tool-actions" style={{ justifyContent: "space-between", alignItems: "center" }}>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, cursor: "pointer" }}>
                  <input
                    checked={input.needsRcd30mA}
                    onChange={(e) => setInput((p) => ({ ...p, needsRcd30mA: e.target.checked }))}
                    type="checkbox"
                  />
                  <span>插座/潮湿回路（校核 30mA RCD）</span>
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, cursor: "pointer" }}>
                  <input
                    checked={input.showLegacy25C}
                    onChange={(e) => setInput((p) => ({ ...p, showLegacy25C: e.target.checked }))}
                    type="checkbox"
                  />
                  <span>显示传统 25°C 手册对照</span>
                </label>
              </div>
            </div>

            <div className="tool-panel">
              <h3>推荐结论与分级告警</h3>
              <div className={styles.heroResultCard}>
                <div className={styles.heroMetricRow}>
                  <div>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {input.mode === "by-current" ? "推荐最小合规标称截面" : "当前指定标称截面"}
                    </span>
                    <div className={styles.heroValue}>
                      {result.activeRow ? `${result.activeRow.sizeMm2} mm²` : "需升级/多拼"}
                    </div>
                  </div>
                  <span className="tool-meta-chip">
                    {result.activeRow?.awgApprox ?? "超出单拼范围"}
                  </span>
                </div>

                <div className={styles.heroSubMetrics}>
                  <div className={styles.miniMetric}>
                    <span>基准 Itab (30°C)</span>
                    <strong>{result.activeRow?.iTab !== null && result.activeRow?.iTab !== undefined ? `${result.activeRow.iTab} A` : "未列示"}</strong>
                  </div>
                  <div className={styles.miniMetric}>
                    <span>修正参考载流量 Iz</span>
                    <strong>{result.activeRow?.iZ !== null && result.activeRow?.iZ !== undefined ? `${result.activeRow.iZ} A` : "未列示"}</strong>
                  </div>
                  <div className={styles.miniMetric}>
                    <span>配合空开 In</span>
                    <strong>
                      {result.activeRow?.suggestedIn
                        ? `${input.curve}${result.activeRow.suggestedIn} (${result.activeRow.breakerType})`
                        : "—"}
                    </strong>
                  </div>
                </div>

                {input.showLegacy25C && (
                  <p style={{ margin: "10px 0 0", fontSize: 12 }}>
                    <Info size={13} style={{ verticalAlign: "middle", marginRight: 4 }} />
                    传统 25°C BV 穿管参考值：
                    <strong>
                      {result.activeRow?.legacy25C ? `${result.activeRow.legacy25C} A` : "仅铜芯 PVC B1 (1.5–35 mm²) 提供对照"}
                    </strong>
                    （较 30°C 国标表偏高，仅供对比理解）。
                  </p>
                )}
              </div>

              <div className={styles.alertStack}>
                {result.alerts.map((alert) => (
                  <AlertBanner detail={alert.detail} key={alert.id} level={alert.level} title={alert.title} />
                ))}
              </div>

              <div className={styles.safetyTemplateA}>
                <strong>安全提示（模板 A）：</strong>本工具依据现行国家标准整理，仅供前期<strong>施工估算</strong>参考，不作为设计院施工图或现场验收依据；未建模式谐波、敷设局部热阻或压降须由<strong>持证电工</strong>按图核定并实测验收。所有数据均在浏览器<strong>本地处理</strong>。
              </div>

              <div className="tool-actions">
                <CopyButton text={copySummary} />
                <Link className="secondary-button" href="/tools/awg-wire-gauge" style={{ display: "inline-flex", alignItems: "center" }}>
                  参考 AWG 线规换算 →
                </Link>
              </div>
            </div>
          </div>

          <details className={styles.detailsBlock}>
            <summary>计算公式、适用边界与依据国标版本（模板 C 统一折叠区）</summary>
            <p style={{ margin: "8px 0 0", color: "var(--text-soft)" }}>
              主表依据 <code>GB/T 16895.6-2014</code>（30°C 空气基准）；修正公式 <code>Iz = Itab × k1 × k2</code>（表 B.52.14 / B.52.17 / B.52.20）；最小铝芯截面 <code>10 mm²</code> 依据 <code>GB 50054-2011</code> 表 3.2.2；过负荷配合 <code>Ib ≤ In ≤ Iz</code> 依据 <code>GB 50054-2011</code> 第 6.3.3 条及 <code>GB/T 10963.1-2020</code>。
            </p>
          </details>
        </div>
      ) : (
        <div>
          <div className={styles.safetyTemplateB}>
            <ShieldWarning size={20} style={{ flex: "0 0 auto", marginTop: 2 }} />
            <div>
              <strong>高压触电危险与操作边界（模板 B 顶部常驻）：</strong>本接线示意仅供原理演示，非施工指令，严禁脱离设计施工图接线；强电作业须由<strong>持证电工</strong>执行停电、验电、挂牌上锁规程，通电前须用 500V 兆欧表（≥ 0.5 MΩ）及接地电阻仪实测验收。
            </div>
          </div>

          <div className={styles.presetStrip}>
            <button
              className={`${styles.presetChip} ${svgTarget === "dual" ? styles.presetChipActive : ""}`}
              onClick={() => setSvgTarget("dual")}
              type="button"
            >
              <strong>① 双控与多控开关</strong>
              <span>交互 SVG · 点击拨动触点</span>
            </button>
            <button
              className={`${styles.presetChip} ${svgTarget === "star-delta" ? styles.presetChipActive : ""}`}
              onClick={() => setSvgTarget("star-delta")}
              type="button"
            >
              <strong>② 三相电机星三角起动</strong>
              <span>交互 SVG · Y/Δ 状态切换</span>
            </button>
            <button
              className={`${styles.presetChip} ${svgTarget === "grounding" ? styles.presetChipActive : ""}`}
              onClick={() => setSvgTarget("grounding")}
              type="button"
            >
              <strong>③ 三相五线与接地制式</strong>
              <span>交互 SVG · TN-S / TN-C-S / TT</span>
            </button>
          </div>

          {svgTarget === "dual" && (
            <div className="tool-workspace-grid">
              <div className="tool-panel">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                  <button
                    className={`${styles.segButton} ${!hasMid ? styles.segButtonActive : ""}`}
                    onClick={() => setHasMid(false)}
                    type="button"
                  >
                    一开双控 (2地)
                  </button>
                  <button
                    className={`${styles.segButton} ${hasMid ? styles.segButtonActive : ""}`}
                    onClick={() => setHasMid(true)}
                    type="button"
                  >
                    三地多控 (含中途开关)
                  </button>
                  <button
                    className={`${styles.segButton} ${faultNeutral ? styles.segButtonActive : ""}`}
                    onClick={() => setFaultNeutral((v) => !v)}
                    type="button"
                  >
                    {faultNeutral ? "关闭错误演示" : "演示：零线误入开关"}
                  </button>
                </div>
                <DualSwitchInteractiveSvg
                  faultNeutralSwitched={faultNeutral}
                  hasMid={hasMid}
                  midCross={midCross}
                  onToggleMid={() => setMidCross((v) => !v)}
                  onToggleS1={() => setS1Top((v) => !v)}
                  onToggleS2={() => setS2Top((v) => !v)}
                  s1Top={s1Top}
                  s2Top={s2Top}
                />
                <p style={{ marginTop: 8 }}>提示：直接点击图上开关面板 S1 / 中途开关 / S2 即可拨动触点。</p>
              </div>
              <div className="tool-panel">
                <h3>穿管线数与施工核对表</h3>
                <div className="match-list">
                  <div className="match-item"><strong>电源 → S1 底盒：</strong>2 根（L 相线红 + N 过路淡蓝，灯具金属外壳另加 PE）</div>
                  <div className="match-item"><strong>S1 ↔ {hasMid ? "中途开关 ↔ " : ""}S2：</strong>2 根控制跳线（建议橙/黄区分相线）</div>
                  <div className="match-item"><strong>S2 → 灯具：</strong>1 根灯控线 + 1 根 N 淡蓝 + 1 根 PE 黄绿</div>
                </div>
                {faultNeutral && (
                  <ToolError>
                    零线误入开关隐患：即使关灯灯灭，灯座火线端仍带 220V 对地电压，易引发关灯 LED 微亮及换灯泡触电事故！
                  </ToolError>
                )}
              </div>
            </div>
          )}

          {svgTarget === "star-delta" && (
            <div className="tool-panel">
              <div className="tool-actions" style={{ marginTop: 0, marginBottom: 12 }}>
                <button
                  className={`${styles.segButton} ${motorStage === "star" ? styles.segButtonActive : ""}`}
                  onClick={() => setMotorStage("star")}
                  type="button"
                >
                  ① 星形起动 (Y · 1/3 起动电流)
                </button>
                <button
                  className={`${styles.segButton} ${motorStage === "delta" ? styles.segButtonActive : ""}`}
                  onClick={() => setMotorStage("delta")}
                  type="button"
                >
                  ② 三角形运行 (Δ · 全压出力)
                </button>
              </div>
              <StarDeltaSchematicSvg stage={motorStage} />
            </div>
          )}

          {svgTarget === "grounding" && (
            <div className="tool-panel">
              <div className="tool-actions" style={{ marginTop: 0, marginBottom: 12 }}>
                {(["TN-S", "TN-C-S", "TT"] as const).map((sys) => (
                  <button
                    className={`${styles.segButton} ${groundSys === sys ? styles.segButtonActive : ""}`}
                    key={sys}
                    onClick={() => setGroundSys(sys)}
                    type="button"
                  >
                    {sys} 系统
                  </button>
                ))}
              </div>
              <GroundingSystemSvg system={groundSys} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
