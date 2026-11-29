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
 * 方案 B：顶置工况条 + 全宽图纸/查表主舞台（单栏分层流，突出宽幅图纸与型钢全宽筛选表）
 */
export function EngineeringVariantB(props: EngineeringWorkbenchProps) {
  const { activeTab } = props;

  if (activeTab === "svg-matrix") {
    return (
      <div>
        <SvgMatrixView filter={props.matrixFilter} setFilter={props.setMatrixFilter} />
        <TierCStandardCard activeTab={activeTab} />
      </div>
    );
  }

  if (activeTab === "steel-catalog") {
    return (
      <div>
        <div className={styles.variantBRibbon}>
          <div className="field-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            <div>
              <ToolLabel>型钢系列筛选</ToolLabel>
              <div className={styles.segmentedRow}>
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
            </div>
            <div>
              <ToolLabel htmlFor="b-steel-q">规格关键字</ToolLabel>
              <input
                className="tool-input"
                id="b-steel-q"
                onChange={(e) => props.setSteelSearch(e.target.value)}
                placeholder="如 HW200 / HN300"
                value={props.steelSearch}
              />
            </div>
            <div>
              <ToolLabel htmlFor="b-steel-wx">最小抵抗矩 Wx ≥ (cm³)</ToolLabel>
              <input
                className="tool-input"
                id="b-steel-wx"
                min={0}
                onChange={(e) => props.setMinWx(Number(e.target.value) || 0)}
                type="number"
                value={props.minWx}
              />
            </div>
          </div>
        </div>

        <div className={styles.variantBStage}>
          <div className={styles.variantBCard}>
            <ToolLabel>全宽热轧型钢规格对照表（点击行联动右侧几何标注）</ToolLabel>
            <div className={styles.tableWrap}>
              <table className={styles.dataTable}>
                <thead>
                  <tr>
                    <th>规格代号</th>
                    <th>系列</th>
                    <th>h × b (mm)</th>
                    <th>A (cm²)</th>
                    <th>线重 (kg/m)</th>
                    <th>Ix (cm⁴)</th>
                    <th>Wx (cm³)</th>
                    <th>ix (cm)</th>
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
                      <td>{row.series}</td>
                      <td>{row.h} × {row.b}</td>
                      <td>{row.areaCm2}</td>
                      <td>{row.weightKgM}</td>
                      <td>{row.ixCm4}</td>
                      <td>{row.wxCm3}</td>
                      <td>{row.ixRadiusCm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.variantBCard}>
            <div className={styles.heroCard}>
              <span className={styles.heroLabel}>选中截面详情</span>
              <div className={styles.heroValue} style={{ fontSize: 20 }}>{props.selectedSection.code}</div>
            </div>
            <SteelSectionSvg section={props.selectedSection} />
            <div className={styles.subMetricGrid} style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              <div className={styles.miniMetric}>
                <span>截面面积 A</span>
                <strong>{props.selectedSection.areaCm2} cm²</strong>
              </div>
              <div className={styles.miniMetric}>
                <span>理论线重</span>
                <strong>{props.selectedSection.weightKgM} kg/m</strong>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.variantBBottom}>
          <div>
            <TierADisclaimer domain="structural" />
            <RelatedToolsDemo activeTab="steel-catalog" />
          </div>
          <TierCStandardCard activeTab="steel-catalog" />
        </div>
      </div>
    );
  }

  if (activeTab === "short-circuit") {
    const sc = evalShortCircuit(props.scInput);
    return (
      <div>
        <TierBBanner domain="electrical" />
        <div className={styles.variantBRibbon}>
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
          <div className="field-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
            <div>
              <ToolLabel>高压电压</ToolLabel>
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
              <ToolLabel>故障点</ToolLabel>
              <div className={styles.segmentedRow}>
                {(["F1", "F2"] as const).map((bus) => (
                  <button
                    className={`${styles.segButton} ${props.scInput.faultBus === bus ? styles.segButtonActive : ""}`}
                    key={bus}
                    onClick={() => props.setScInput({ ...props.scInput, faultBus: bus })}
                    type="button"
                  >
                    {bus}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <ToolLabel htmlFor="b-sc-mva">系统 Sd (MVA)</ToolLabel>
              <input
                className="tool-input"
                id="b-sc-mva"
                min={50}
                onChange={(e) => props.setScInput({ ...props.scInput, upstreamMva: Number(e.target.value) || 250 })}
                type="number"
                value={props.scInput.upstreamMva}
              />
            </div>
            <div>
              <ToolLabel htmlFor="b-sc-km">进线长 (km)</ToolLabel>
              <input
                className="tool-input"
                id="b-sc-km"
                min={0}
                onChange={(e) => props.setScInput({ ...props.scInput, cableKm: Number(e.target.value) || 0 })}
                step={0.1}
                type="number"
                value={props.scInput.cableKm}
              />
            </div>
            <div>
              <ToolLabel>配变 kVA</ToolLabel>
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
          </div>
        </div>

        <div className={styles.variantBStage}>
          <div className={styles.variantBCard}>
            <ToolLabel>供配电单线等效阻抗与短路节点图（65% 宽幅图纸舞台）</ToolLabel>
            <ShortCircuitSingleLineSvg
              ik3={sc.ik3}
              input={props.scInput}
              ip={sc.ip}
              xLine={sc.xLine}
              xSys={sc.xSys}
              xTrans={sc.xTrans}
            />
          </div>
          <div className={styles.variantBCard}>
            <div className={styles.heroCard}>
              <span className={styles.heroLabel}>三相短路电流 Ik(3)</span>
              <div className={styles.heroValue}>{sc.ik3.toFixed(2)} kA</div>
              <div className={styles.subMetricGrid} style={{ gridTemplateColumns: "1fr 1fr" }}>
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
            <div style={{ marginTop: 10, fontSize: 12, color: "var(--text-soft)" }}>
              电抗占比：系统 {sc.shareSys.toFixed(0)}% · 电缆 {sc.shareLine.toFixed(0)}% · 变压器 {sc.shareTrans.toFixed(0)}%
              <div className={styles.meterTrack}>
                <div className={styles.meterBar} style={{ width: `${Math.min(100, sc.shareTrans || sc.shareSys)}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.variantBBottom}>
          <div>
            <ProtoAlertStack alerts={sc.alerts} />
            <TierADisclaimer domain="electrical" />
            <RelatedToolsDemo activeTab="short-circuit" />
          </div>
          <TierCStandardCard activeTab="short-circuit" />
        </div>
      </div>
    );
  }

  if (activeTab === "lightning") {
    const lt = evalLightning(props.ltInput);
    return (
      <div>
        <TierBBanner domain="electrical" />
        <div className={styles.variantBRibbon}>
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
          <div className="field-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
            <div>
              <ToolLabel>类别</ToolLabel>
              <div className={styles.segmentedRow}>
                {([1, 2, 3] as const).map((cat) => (
                  <button
                    className={`${styles.segButton} ${props.ltInput.category === cat ? styles.segButtonActive : ""}`}
                    key={cat}
                    onClick={() => props.setLtInput({ ...props.ltInput, category: cat })}
                    type="button"
                  >
                    {cat}类
                  </button>
                ))}
              </div>
            </div>
            <div>
              <ToolLabel>模式</ToolLabel>
              <div className={styles.segmentedRow}>
                {(["single", "double"] as const).map((mode) => (
                  <button
                    className={`${styles.segButton} ${props.ltInput.mode === mode ? styles.segButtonActive : ""}`}
                    key={mode}
                    onClick={() => props.setLtInput({ ...props.ltInput, mode })}
                    type="button"
                  >
                    {mode === "single" ? "单杆" : "双杆"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <ToolLabel htmlFor="b-lt-h">杆高 h (m)</ToolLabel>
              <input
                className="tool-input"
                id="b-lt-h"
                min={2}
                onChange={(e) => props.setLtInput({ ...props.ltInput, rodHeight: Number(e.target.value) || 20 })}
                type="number"
                value={props.ltInput.rodHeight}
              />
            </div>
            <div>
              <ToolLabel htmlFor="b-lt-hx">物高 hx (m)</ToolLabel>
              <input
                className="tool-input"
                id="b-lt-hx"
                min={0}
                onChange={(e) => props.setLtInput({ ...props.ltInput, targetHeight: Number(e.target.value) || 0 })}
                type="number"
                value={props.ltInput.targetHeight}
              />
            </div>
          </div>
        </div>

        <div className={styles.variantBStage}>
          <div className={styles.variantBCard}>
            <ToolLabel>滚球法保护包络剖面图（全宽展示）</ToolLabel>
            <LightningRollingSphereSvg hEff={lt.hEff} hr={lt.hr} input={props.ltInput} r0={lt.r0} rx={lt.rx} />
          </div>
          <div className={styles.variantBCard}>
            <div className={styles.heroCard}>
              <span className={styles.heroLabel}>hx 高度保护半径 rx</span>
              <div className={styles.heroValue}>{lt.rx.toFixed(2)} m</div>
              <div className={styles.subMetricGrid} style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div className={styles.miniMetric}>
                  <span>滚球半径 hr</span>
                  <strong>{lt.hr} m</strong>
                </div>
                <div className={styles.miniMetric}>
                  <span>地面半径 r0</span>
                  <strong>{lt.r0.toFixed(2)} m</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.variantBBottom}>
          <div>
            <ProtoAlertStack alerts={lt.alerts} />
            <TierADisclaimer domain="electrical" />
            <RelatedToolsDemo activeTab="lightning" />
          </div>
          <TierCStandardCard activeTab="lightning" />
        </div>
      </div>
    );
  }

  // beam-rc
  const rc = evalBeamRc(props.beamInput);
  return (
    <div>
      <TierBBanner domain="structural" />
      <div className={styles.variantBRibbon}>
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
        <div className="field-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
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
                  {s === "simply-supported" ? "简支" : "悬臂"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <ToolLabel htmlFor="b-beam-l">跨长 L (m)</ToolLabel>
            <input
              className="tool-input"
              id="b-beam-l"
              min={0.5}
              onChange={(e) => props.setBeamInput({ ...props.beamInput, spanM: Number(e.target.value) || 6 })}
              step={0.5}
              type="number"
              value={props.beamInput.spanM}
            />
          </div>
          <div>
            <ToolLabel htmlFor="b-beam-q">均布荷载 q (kN/m)</ToolLabel>
            <input
              className="tool-input"
              id="b-beam-q"
              min={1}
              onChange={(e) => props.setBeamInput({ ...props.beamInput, qKnM: Number(e.target.value) || 20 })}
              type="number"
              value={props.beamInput.qKnM}
            />
          </div>
          <div>
            <ToolLabel htmlFor="b-beam-h">梁高 h (mm)</ToolLabel>
            <input
              className="tool-input"
              id="b-beam-h"
              min={200}
              onChange={(e) => props.setBeamInput({ ...props.beamInput, hMm: Number(e.target.value) || 500 })}
              step={50}
              type="number"
              value={props.beamInput.hMm}
            />
          </div>
          <div>
            <ToolLabel>混凝土/纵筋</ToolLabel>
            <div className={styles.segmentedRow}>
              {(["C25", "C30", "C35"] as const).map((g) => (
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
        </div>
      </div>

      <div className={styles.variantBStage}>
        <div className={styles.variantBCard}>
          <ToolLabel>梁内力包络与截面配筋双联示意图</ToolLabel>
          <BeamAndRcSectionSvg
            input={props.beamInput}
            mMax={rc.mMax}
            overReinforced={rc.overReinforced}
            vMax={rc.vMax}
            xi={rc.xi}
            xiB={rc.xiB}
          />
        </div>
        <div className={styles.variantBCard}>
          <div className={styles.heroCard}>
            <span className={styles.heroLabel}>单筋受弯所需纵筋面积 As</span>
            <div className={styles.heroValue}>{rc.asFinal !== null ? `${rc.asFinal.toFixed(0)} mm²` : "超筋阻断"}</div>
            <div className={styles.subMetricGrid} style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className={styles.miniMetric}>
                <span>控制弯矩 Mmax</span>
                <strong>{rc.mMax.toFixed(1)} kN·m</strong>
              </div>
              <div className={styles.miniMetric}>
                <span>受压区比 ξ/ξb</span>
                <strong>{rc.xi.toFixed(3)} / {rc.xiB}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.variantBBottom}>
        <div>
          <ProtoAlertStack alerts={rc.alerts} />
          <TierADisclaimer domain="structural" />
          <RelatedToolsDemo activeTab="beam-rc" />
        </div>
        <TierCStandardCard activeTab="beam-rc" />
      </div>
    </div>
  );
}
