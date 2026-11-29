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
 * 方案 C：左侧参数大纲轨 (320px) + 右侧计算书式工作台 (1fr 非对称双栏)
 */
export function EngineeringVariantC(props: EngineeringWorkbenchProps) {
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
      <div className={styles.variantCGrid}>
        <aside className={styles.variantCRail}>
          <h3>型钢筛选大纲</h3>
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
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div>
              <ToolLabel htmlFor="c-steel-q">规格关键字</ToolLabel>
              <input
                className="tool-input"
                id="c-steel-q"
                onChange={(e) => props.setSteelSearch(e.target.value)}
                placeholder="如 HW200 / HN300"
                value={props.steelSearch}
              />
            </div>
            <div>
              <ToolLabel htmlFor="c-steel-wx">最小 Wx ≥ (cm³)</ToolLabel>
              <input
                className="tool-input"
                id="c-steel-wx"
                min={0}
                onChange={(e) => props.setMinWx(Number(e.target.value) || 0)}
                type="number"
                value={props.minWx}
              />
            </div>
          </div>
          <SteelSectionSvg section={props.selectedSection} />
        </aside>

        <div className={styles.variantCSheet}>
          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>01</span> 选中截面几何与力学特征：{props.selectedSection.code}
          </div>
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
              <span>强轴惯性矩 Ix</span>
              <strong>{props.selectedSection.ixCm4} cm⁴</strong>
            </div>
          </div>

          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>02</span> 热轧型钢静态参数对照表（共匹配 {props.filteredSections.length} 项）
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

          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>03</span> 工程估算边界与国标依据
          </div>
          <TierADisclaimer domain="structural" />
          <TierCStandardCard activeTab="steel-catalog" />
          <RelatedToolsDemo activeTab="steel-catalog" />
        </div>
      </div>
    );
  }

  if (activeTab === "short-circuit") {
    const sc = evalShortCircuit(props.scInput);
    return (
      <div className={styles.variantCGrid}>
        <aside className={styles.variantCRail}>
          <h3>工况输入参数轨</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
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
            <div>
              <ToolLabel>高压等级 / 故障点</ToolLabel>
              <div className={styles.segmentedRow}>
                <button
                  className={`${styles.segButton} ${props.scInput.hvVoltageKv === 10 ? styles.segButtonActive : ""}`}
                  onClick={() => props.setScInput({ ...props.scInput, hvVoltageKv: 10 })}
                  type="button"
                >
                  10kV
                </button>
                <button
                  className={`${styles.segButton} ${props.scInput.hvVoltageKv === 35 ? styles.segButtonActive : ""}`}
                  onClick={() => props.setScInput({ ...props.scInput, hvVoltageKv: 35 })}
                  type="button"
                >
                  35kV
                </button>
                <button
                  className={`${styles.segButton} ${props.scInput.faultBus === "F1" ? styles.segButtonActive : ""}`}
                  onClick={() => props.setScInput({ ...props.scInput, faultBus: "F1" })}
                  type="button"
                >
                  F1
                </button>
                <button
                  className={`${styles.segButton} ${props.scInput.faultBus === "F2" ? styles.segButtonActive : ""}`}
                  onClick={() => props.setScInput({ ...props.scInput, faultBus: "F2" })}
                  type="button"
                >
                  F2
                </button>
              </div>
            </div>
            <div>
              <ToolLabel htmlFor="c-sc-mva">上游 Sd (MVA)</ToolLabel>
              <input
                className="tool-input"
                id="c-sc-mva"
                min={50}
                onChange={(e) => props.setScInput({ ...props.scInput, upstreamMva: Number(e.target.value) || 250 })}
                type="number"
                value={props.scInput.upstreamMva}
              />
            </div>
            <div>
              <ToolLabel htmlFor="c-sc-uk">变压器 Uk (%)</ToolLabel>
              <input
                className="tool-input"
                id="c-sc-uk"
                min={2}
                onChange={(e) => props.setScInput({ ...props.scInput, ukPercent: Number(e.target.value) || 4.5 })}
                step={0.5}
                type="number"
                value={props.scInput.ukPercent}
              />
            </div>
          </div>
          <RelatedToolsDemo activeTab="short-circuit" />
        </aside>

        <div className={styles.variantCSheet}>
          <TierBBanner domain="electrical" />
          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>01</span> 计算结论摘要（{props.scInput.faultBus} 节点）
          </div>
          <div className={styles.heroCard}>
            <span className={styles.heroLabel}>三相稳态短路电流 Ik(3)</span>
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
                <span>总电抗标幺 X*</span>
                <strong>{sc.xTotal.toFixed(3)}</strong>
              </div>
            </div>
          </div>

          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>02</span> 单线等效阻抗示意图
          </div>
          <ShortCircuitSingleLineSvg
            ik3={sc.ik3}
            input={props.scInput}
            ip={sc.ip}
            xLine={sc.xLine}
            xSys={sc.xSys}
            xTrans={sc.xTrans}
          />

          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>03</span> 规范校核告警与溯源
          </div>
          <ProtoAlertStack alerts={sc.alerts} />
          <TierADisclaimer domain="electrical" />
          <TierCStandardCard activeTab="short-circuit" />
        </div>
      </div>
    );
  }

  if (activeTab === "lightning") {
    const lt = evalLightning(props.ltInput);
    return (
      <div className={styles.variantCGrid}>
        <aside className={styles.variantCRail}>
          <h3>防雷滚球参数轨</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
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
            <div>
              <ToolLabel htmlFor="c-lt-h">接闪杆高 h (m)</ToolLabel>
              <input
                className="tool-input"
                id="c-lt-h"
                min={2}
                onChange={(e) => props.setLtInput({ ...props.ltInput, rodHeight: Number(e.target.value) || 20 })}
                type="number"
                value={props.ltInput.rodHeight}
              />
            </div>
            <div>
              <ToolLabel htmlFor="c-lt-hx">被保护物高 hx (m)</ToolLabel>
              <input
                className="tool-input"
                id="c-lt-hx"
                min={0}
                onChange={(e) => props.setLtInput({ ...props.ltInput, targetHeight: Number(e.target.value) || 0 })}
                type="number"
                value={props.ltInput.targetHeight}
              />
            </div>
          </div>
        </aside>

        <div className={styles.variantCSheet}>
          <TierBBanner domain="electrical" />
          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>01</span> 保护半径核定结论
          </div>
          <div className={styles.heroCard}>
            <span className={styles.heroLabel}>hx = {props.ltInput.targetHeight} m 处保护半径 rx</span>
            <div className={styles.heroValue}>{lt.rx.toFixed(2)} m</div>
          </div>
          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>02</span> 滚球法保护包络图
          </div>
          <LightningRollingSphereSvg hEff={lt.hEff} hr={lt.hr} input={props.ltInput} r0={lt.r0} rx={lt.rx} />
          <div className={styles.sheetSectionHeader}>
            <span className={styles.sheetNum}>03</span> 强条告警与公式溯源
          </div>
          <ProtoAlertStack alerts={lt.alerts} />
          <TierADisclaimer domain="electrical" />
          <TierCStandardCard activeTab="lightning" />
        </div>
      </div>
    );
  }

  // beam-rc
  const rc = evalBeamRc(props.beamInput);
  return (
    <div className={styles.variantCGrid}>
      <aside className={styles.variantCRail}>
        <h3>梁截面与荷载参数轨</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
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
          <div>
            <ToolLabel htmlFor="c-beam-l">跨长 L (m)</ToolLabel>
            <input
              className="tool-input"
              id="c-beam-l"
              min={0.5}
              onChange={(e) => props.setBeamInput({ ...props.beamInput, spanM: Number(e.target.value) || 6 })}
              step={0.5}
              type="number"
              value={props.beamInput.spanM}
            />
          </div>
          <div>
            <ToolLabel htmlFor="c-beam-q">均布荷载 q (kN/m)</ToolLabel>
            <input
              className="tool-input"
              id="c-beam-q"
              min={1}
              onChange={(e) => props.setBeamInput({ ...props.beamInput, qKnM: Number(e.target.value) || 20 })}
              type="number"
              value={props.beamInput.qKnM}
            />
          </div>
          <div>
            <ToolLabel htmlFor="c-beam-h">截面高度 h (mm)</ToolLabel>
            <input
              className="tool-input"
              id="c-beam-h"
              min={200}
              onChange={(e) => props.setBeamInput({ ...props.beamInput, hMm: Number(e.target.value) || 500 })}
              step={50}
              type="number"
              value={props.beamInput.hMm}
            />
          </div>
        </div>
        <RelatedToolsDemo activeTab="beam-rc" />
      </aside>

      <div className={styles.variantCSheet}>
        <TierBBanner domain="structural" />
        <div className={styles.sheetSectionHeader}>
          <span className={styles.sheetNum}>01</span> 承载能力与正常使用极限状态摘要
        </div>
        <div className={styles.heroCard}>
          <span className={styles.heroLabel}>单筋受弯所需纵筋面积 As</span>
          <div className={styles.heroValue}>{rc.asFinal !== null ? `${rc.asFinal.toFixed(0)} mm²` : "超筋阻断（停止输出）"}</div>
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
              <span>参考挠度</span>
              <strong>{rc.deflectionMm.toFixed(1)} mm</strong>
            </div>
          </div>
        </div>

        <div className={styles.sheetSectionHeader}>
          <span className={styles.sheetNum}>02</span> 梁内力包络与截面配筋剖面
        </div>
        <BeamAndRcSectionSvg
          input={props.beamInput}
          mMax={rc.mMax}
          overReinforced={rc.overReinforced}
          vMax={rc.vMax}
          xi={rc.xi}
          xiB={rc.xiB}
        />

        <div className={styles.sheetSectionHeader}>
          <span className={styles.sheetNum}>03</span> 强条告警与规范依据
        </div>
        <ProtoAlertStack alerts={rc.alerts} />
        <TierADisclaimer domain="structural" />
        <TierCStandardCard activeTab="beam-rc" />
      </div>
    </div>
  );
}
