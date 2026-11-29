"use client";

import { ToolLabel } from "@/components/tools/shared";
import {
  BEAM_RC_PRESETS,
  LIGHTNING_PRESETS,
  SHORT_CIRCUIT_PRESETS,
  evalBeamRc,
  evalLightning,
  evalShortCircuit,
} from "./engineering-prototype-data";
import {
  ProtoAlertStack,
  RelatedToolsDemo,
  SvgMatrixView,
  TierADisclaimer,
  TierBBanner,
  TierCStandardCard,
  type EngineeringWorkbenchProps,
} from "./engineering-prototype-shared";
import {
  BeamAndRcSectionSvg,
  LightningRollingSphereSvg,
  ShortCircuitSingleLineSvg,
  SteelSectionSvg,
} from "./engineering-svg-diagrams";
import styles from "./engineering-prototype.module.css";

/**
 * 方案 A：标准双栏工程台（复用全站 tool-workspace-grid 50/50 左右双栏）
 */
export function EngineeringVariantA(props: EngineeringWorkbenchProps) {
  const { activeTab } = props;

  if (activeTab === "svg-matrix") {
    return (
      <div>
        <SvgMatrixView filter={props.matrixFilter} setFilter={props.setMatrixFilter} />
        <TierCStandardCard activeTab={activeTab} />
      </div>
    );
  }

  if (activeTab === "short-circuit") {
    const sc = evalShortCircuit(props.scInput);
    return (
      <div>
        <TierBBanner domain="electrical" />
        <div className={styles.presetStrip}>
          {SHORT_CIRCUIT_PRESETS.map((p) => (
            <button
              className={`${styles.presetChip} ${props.scInput.presetId === p.id ? styles.presetChipActive : ""}`}
              key={p.id}
              onClick={() => props.setScInput(p.value)}
              type="button"
            >
              <strong>{p.label}</strong>
              <span>{p.tag}</span>
            </button>
          ))}
        </div>

        <div className="tool-workspace-grid">
          <div className="tool-panel">
            <h3>系统与变压器工况参数</h3>
            <div className="field-grid">
              <div>
                <ToolLabel>高压侧电压</ToolLabel>
                <div className={styles.segmentedRow}>
                  {([10, 35] as const).map((kv) => (
                    <button
                      className={`${styles.segButton} ${props.scInput.hvVoltageKv === kv ? styles.segButtonActive : ""}`}
                      key={kv}
                      onClick={() => props.setScInput({ ...props.scInput, hvVoltageKv: kv })}
                      type="button"
                    >
                      {kv} kV
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <ToolLabel>故障计算节点</ToolLabel>
                <div className={styles.segmentedRow}>
                  {(["F1", "F2"] as const).map((bus) => (
                    <button
                      className={`${styles.segButton} ${props.scInput.faultBus === bus ? styles.segButtonActive : ""}`}
                      key={bus}
                      onClick={() => props.setScInput({ ...props.scInput, faultBus: bus })}
                      type="button"
                    >
                      {bus === "F1" ? "F1 高压母线" : "F2 低压母线"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <ToolLabel htmlFor="a-sc-mva">上游短路容量 Sd (MVA)</ToolLabel>
                <input
                  className="tool-input"
                  id="a-sc-mva"
                  min={50}
                  onChange={(e) => props.setScInput({ ...props.scInput, upstreamMva: Number(e.target.value) || 250 })}
                  type="number"
                  value={props.scInput.upstreamMva}
                />
              </div>
              <div>
                <ToolLabel htmlFor="a-sc-km">进线电缆长度 (km)</ToolLabel>
                <input
                  className="tool-input"
                  id="a-sc-km"
                  min={0}
                  onChange={(e) => props.setScInput({ ...props.scInput, cableKm: Number(e.target.value) || 0 })}
                  step={0.1}
                  type="number"
                  value={props.scInput.cableKm}
                />
              </div>
              <div>
                <ToolLabel>配电变压器容量</ToolLabel>
                <div className={styles.segmentedRow}>
                  {([630, 1000, 1600] as const).map((kva) => (
                    <button
                      className={`${styles.segButton} ${props.scInput.transformerKva === kva ? styles.segButtonActive : ""}`}
                      key={kva}
                      onClick={() => props.setScInput({ ...props.scInput, transformerKva: kva })}
                      type="button"
                    >
                      {kva}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <ToolLabel htmlFor="a-sc-uk">阻抗电压 Uk (%)</ToolLabel>
                <input
                  className="tool-input"
                  id="a-sc-uk"
                  min={2}
                  onChange={(e) => props.setScInput({ ...props.scInput, ukPercent: Number(e.target.value) || 4.5 })}
                  step={0.5}
                  type="number"
                  value={props.scInput.ukPercent}
                />
              </div>
            </div>
          </div>

          <div className="tool-panel">
            <div className={styles.heroCard}>
              <span className={styles.heroLabel}>
                {props.scInput.faultBus === "F1" ? `${props.scInput.hvVoltageKv} kV 高压侧` : "0.4 kV 低压母线"} · 三相短路电流 Ik(3)
              </span>
              <div className={styles.heroValue}>{sc.ik3.toFixed(2)} kA</div>
              <div className={styles.subMetricGrid}>
                <div className={styles.miniMetric}>
                  <span>两相短路 Ik(2)</span>
                  <strong>{sc.ik2.toFixed(2)} kA</strong>
                </div>
                <div className={styles.miniMetric}>
                  <span>冲击峰值 ip</span>
                  <strong>{sc.ip.toFixed(2)} kA</strong>
                </div>
                <div className={styles.miniMetric}>
                  <span>短路容量 Sk</span>
                  <strong>{sc.sk.toFixed(1)} MVA</strong>
                </div>
              </div>
            </div>
            <ShortCircuitSingleLineSvg
              ik3={sc.ik3}
              input={props.scInput}
              ip={sc.ip}
              xLine={sc.xLine}
              xSys={sc.xSys}
              xTrans={sc.xTrans}
            />
            <ProtoAlertStack alerts={sc.alerts} />
            <TierADisclaimer domain="electrical" />
            <RelatedToolsDemo activeTab="short-circuit" />
          </div>
        </div>
        <TierCStandardCard activeTab="short-circuit" />
      </div>
    );
  }

  if (activeTab === "lightning") {
    const lt = evalLightning(props.ltInput);
    return (
      <div>
        <TierBBanner domain="electrical" />
        <div className={styles.presetStrip}>
          {LIGHTNING_PRESETS.map((p) => (
            <button
              className={`${styles.presetChip} ${props.ltInput.presetId === p.id ? styles.presetChipActive : ""}`}
              key={p.id}
              onClick={() => props.setLtInput(p.value)}
              type="button"
            >
              <strong>{p.label}</strong>
              <span>{p.tag}</span>
            </button>
          ))}
        </div>

        <div className="tool-workspace-grid">
          <div className="tool-panel">
            <h3>接闪杆与被保护物参数</h3>
            <div className="field-grid">
              <div>
                <ToolLabel>防雷类别 (hr)</ToolLabel>
                <div className={styles.segmentedRow}>
                  {([1, 2, 3] as const).map((cat) => (
                    <button
                      className={`${styles.segButton} ${props.ltInput.category === cat ? styles.segButtonActive : ""}`}
                      key={cat}
                      onClick={() => props.setLtInput({ ...props.ltInput, category: cat })}
                      type="button"
                    >
                      {cat} 类
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <ToolLabel>布置形式</ToolLabel>
                <div className={styles.segmentedRow}>
                  {(["single", "double"] as const).map((mode) => (
                    <button
                      className={`${styles.segButton} ${props.ltInput.mode === mode ? styles.segButtonActive : ""}`}
                      key={mode}
                      onClick={() => props.setLtInput({ ...props.ltInput, mode })}
                      type="button"
                    >
                      {mode === "single" ? "单支杆" : "双等高杆"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <ToolLabel htmlFor="a-lt-h">接闪杆高度 h (m)</ToolLabel>
                <input
                  className="tool-input"
                  id="a-lt-h"
                  min={2}
                  onChange={(e) => props.setLtInput({ ...props.ltInput, rodHeight: Number(e.target.value) || 20 })}
                  type="number"
                  value={props.ltInput.rodHeight}
                />
              </div>
              <div>
                <ToolLabel htmlFor="a-lt-hx">被保护物高度 hx (m)</ToolLabel>
                <input
                  className="tool-input"
                  id="a-lt-hx"
                  min={0}
                  onChange={(e) => props.setLtInput({ ...props.ltInput, targetHeight: Number(e.target.value) || 0 })}
                  type="number"
                  value={props.ltInput.targetHeight}
                />
              </div>
              {props.ltInput.mode === "double" && (
                <div>
                  <ToolLabel htmlFor="a-lt-d">两杆间距 D (m)</ToolLabel>
                  <input
                    className="tool-input"
                    id="a-lt-d"
                    min={2}
                    onChange={(e) => props.setLtInput({ ...props.ltInput, rodSpacing: Number(e.target.value) || 20 })}
                    type="number"
                    value={props.ltInput.rodSpacing}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="tool-panel">
            <div className={styles.heroCard}>
              <span className={styles.heroLabel}>hx = {props.ltInput.targetHeight} m 处单杆保护半径 rx</span>
              <div className={styles.heroValue}>{lt.rx.toFixed(2)} m</div>
              <div className={styles.subMetricGrid}>
                <div className={styles.miniMetric}>
                  <span>滚球半径 hr</span>
                  <strong>{lt.hr} m</strong>
                </div>
                <div className={styles.miniMetric}>
                  <span>地面半径 r0</span>
                  <strong>{lt.r0.toFixed(2)} m</strong>
                </div>
                <div className={styles.miniMetric}>
                  <span>{props.ltInput.mode === "double" ? "联合半宽 bx" : "有效计算高度"}</span>
                  <strong>{props.ltInput.mode === "double" ? `${lt.b0.toFixed(2)} m` : `${lt.hEff} m`}</strong>
                </div>
              </div>
            </div>
            <LightningRollingSphereSvg hEff={lt.hEff} hr={lt.hr} input={props.ltInput} r0={lt.r0} rx={lt.rx} />
            <ProtoAlertStack alerts={lt.alerts} />
            <TierADisclaimer domain="electrical" />
            <RelatedToolsDemo activeTab="lightning" />
          </div>
        </div>
        <TierCStandardCard activeTab="lightning" />
      </div>
    );
  }

  if (activeTab === "steel-catalog") {
    return (
      <div>
        <div className="tool-workspace-grid">
          <div className="tool-panel">
            <h3>筛选条件与选中截面图解</h3>
            <div className={styles.segmentedRow} style={{ marginBottom: 10 }}>
              {(["ALL", "HW", "HM", "HN", "槽钢", "角钢"] as const).map((s) => (
                <button
                  className={`${styles.segButton} ${props.steelSeries === s ? styles.segButtonActive : ""}`}
                  key={s}
                  onClick={() => props.setSteelSeries(s)}
                  type="button"
                >
                  {s === "ALL" ? "全部" : s}
                </button>
              ))}
            </div>
            <div className="field-grid">
              <div>
                <ToolLabel htmlFor="a-steel-q">规格关键字</ToolLabel>
                <input
                  className="tool-input"
                  id="a-steel-q"
                  onChange={(e) => props.setSteelSearch(e.target.value)}
                  placeholder="如 HW200 / HN300"
                  value={props.steelSearch}
                />
              </div>
              <div>
                <ToolLabel htmlFor="a-steel-wx">最小抵抗矩 Wx ≥ (cm³)</ToolLabel>
                <input
                  className="tool-input"
                  id="a-steel-wx"
                  min={0}
                  onChange={(e) => props.setMinWx(Number(e.target.value) || 0)}
                  type="number"
                  value={props.minWx}
                />
              </div>
            </div>
            <SteelSectionSvg section={props.selectedSection} />
            <div className={styles.subMetricGrid}>
              <div className={styles.miniMetric}>
                <span>截面面积 A</span>
                <strong>{props.selectedSection.areaCm2} cm²</strong>
              </div>
              <div className={styles.miniMetric}>
                <span>理论线重</span>
                <strong>{props.selectedSection.weightKgM} kg/m</strong>
              </div>
              <div className={styles.miniMetric}>
                <span>惯性矩 Ix</span>
                <strong>{props.selectedSection.ixCm4} cm⁴</strong>
              </div>
            </div>
          </div>

          <div className="tool-panel">
            <div className={styles.heroCard}>
              <span className={styles.heroLabel}>当前选中型钢截面（点击右侧列表切换）</span>
              <div className={styles.heroValue} style={{ fontSize: 22 }}>{props.selectedSection.code}</div>
            </div>
            <div className={styles.tableWrap}>
              <table className={styles.dataTable}>
                <thead>
                  <tr>
                    <th>规格</th>
                    <th>A (cm²)</th>
                    <th>线重 (kg/m)</th>
                    <th>Ix (cm⁴)</th>
                    <th>Wx (cm³)</th>
                  </tr>
                </thead>
                <tbody>
                  {props.filteredSections.map((row) => (
                    <tr
                      className={`${styles.dataRowClickable} ${row.code === props.selectedSection.code ? styles.dataRowActive : ""}`}
                      key={row.code}
                      onClick={() => props.setSelectedSectionCode(row.code)}
                    >
                      <td>{row.code}</td>
                      <td>{row.areaCm2}</td>
                      <td>{row.weightKgM}</td>
                      <td>{row.ixCm4}</td>
                      <td>{row.wxCm3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <TierADisclaimer domain="structural" />
            <RelatedToolsDemo activeTab="steel-catalog" />
          </div>
        </div>
        <TierCStandardCard activeTab="steel-catalog" />
      </div>
    );
  }

  // beam-rc
  const rc = evalBeamRc(props.beamInput);
  return (
    <div>
      <TierBBanner domain="structural" />
      <div className={styles.presetStrip}>
        {BEAM_RC_PRESETS.map((p) => (
          <button
            className={`${styles.presetChip} ${props.beamInput.presetId === p.id ? styles.presetChipActive : ""}`}
            key={p.id}
            onClick={() => props.setBeamInput(p.value)}
            type="button"
          >
            <strong>{p.label}</strong>
            <span>{p.tag}</span>
          </button>
        ))}
      </div>
      <div className="tool-workspace-grid">
        <div className="tool-panel">
          <h3>梁跨度、荷载与截面材料</h3>
          <div className="field-grid">
            <div>
              <ToolLabel>支座边界</ToolLabel>
              <div className={styles.segmentedRow}>
                {(["simply-supported", "cantilever"] as const).map((s) => (
                  <button
                    className={`${styles.segButton} ${props.beamInput.supportType === s ? styles.segButtonActive : ""}`}
                    key={s}
                    onClick={() => props.setBeamInput({ ...props.beamInput, supportType: s })}
                    type="button"
                  >
                    {s === "simply-supported" ? "简支梁" : "悬臂梁"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <ToolLabel htmlFor="a-beam-l">跨长 L (m)</ToolLabel>
              <input
                className="tool-input"
                id="a-beam-l"
                min={0.5}
                onChange={(e) => props.setBeamInput({ ...props.beamInput, spanM: Number(e.target.value) || 6 })}
                step={0.5}
                type="number"
                value={props.beamInput.spanM}
              />
            </div>
            <div>
              <ToolLabel htmlFor="a-beam-q">均布荷载设计值 q (kN/m)</ToolLabel>
              <input
                className="tool-input"
                id="a-beam-q"
                min={1}
                onChange={(e) => props.setBeamInput({ ...props.beamInput, qKnM: Number(e.target.value) || 20 })}
                type="number"
                value={props.beamInput.qKnM}
              />
            </div>
            <div>
              <ToolLabel htmlFor="a-beam-h">截面高度 h (mm)</ToolLabel>
              <input
                className="tool-input"
                id="a-beam-h"
                min={200}
                onChange={(e) => props.setBeamInput({ ...props.beamInput, hMm: Number(e.target.value) || 500 })}
                step={50}
                type="number"
                value={props.beamInput.hMm}
              />
            </div>
            <div>
              <ToolLabel>混凝土等级</ToolLabel>
              <div className={styles.segmentedRow}>
                {(["C25", "C30", "C35", "C40"] as const).map((g) => (
                  <button
                    className={`${styles.segButton} ${props.beamInput.concreteGrade === g ? styles.segButtonActive : ""}`}
                    key={g}
                    onClick={() => props.setBeamInput({ ...props.beamInput, concreteGrade: g })}
                    type="button"
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <ToolLabel>纵筋牌号</ToolLabel>
              <div className={styles.segmentedRow}>
                {(["HRB400", "HRB500"] as const).map((r) => (
                  <button
                    className={`${styles.segButton} ${props.beamInput.rebarGrade === r ? styles.segButtonActive : ""}`}
                    key={r}
                    onClick={() => props.setBeamInput({ ...props.beamInput, rebarGrade: r })}
                    type="button"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="tool-panel">
          <div className={styles.heroCard}>
            <span className={styles.heroLabel}>单筋受弯估算所需纵筋面积 As</span>
            <div className={styles.heroValue}>
              {rc.asFinal !== null ? `${rc.asFinal.toFixed(0)} mm²` : "超筋阻断（停止输出）"}
            </div>
            <div className={styles.subMetricGrid}>
              <div className={styles.miniMetric}>
                <span>控制弯矩 Mmax</span>
                <strong>{rc.mMax.toFixed(1)} kN·m</strong>
              </div>
              <div className={styles.miniMetric}>
                <span>相对受压区 ξ</span>
                <strong>{rc.xi.toFixed(3)} / {rc.xiB}</strong>
              </div>
              <div className={styles.miniMetric}>
                <span>线弹性参考挠度</span>
                <strong>{rc.deflectionMm.toFixed(1)} mm (L/{Math.round(rc.deflectionRatio)})</strong>
              </div>
            </div>
          </div>
          <BeamAndRcSectionSvg
            input={props.beamInput}
            mMax={rc.mMax}
            overReinforced={rc.overReinforced}
            vMax={rc.vMax}
            xi={rc.xi}
            xiB={rc.xiB}
          />
          <ProtoAlertStack alerts={rc.alerts} />
          <TierADisclaimer domain="structural" />
          <RelatedToolsDemo activeTab="beam-rc" />
        </div>
      </div>
      <TierCStandardCard activeTab="beam-rc" />
    </div>
  );
}
