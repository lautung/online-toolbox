"use client";

import type {
  BeamRcInput,
  LightningInput,
  ShortCircuitInput,
  SteelSectionSample,
} from "./engineering-prototype-data";
import styles from "./engineering-prototype.module.css";

/** 1. 供配电单线与短路节点示意图（电气工程 #0284c7） */
export function ShortCircuitSingleLineSvg({
  input,
  xSys,
  xLine,
  xTrans,
  ik3,
  ip,
}: {
  input: ShortCircuitInput;
  xSys: number;
  xLine: number;
  xTrans: number;
  ik3: number;
  ip: number;
}) {
  const f1Active = input.faultBus === "F1";
  return (
    <div className={styles.svgWrap}>
      <svg
        aria-label="供配电单线等效电抗与短路节点示意图"
        className={styles.svgResponsive}
        role="img"
        viewBox="0 0 640 220"
      >
        <rect
          fill="var(--surface)"
          height="216"
          rx="10"
          stroke="var(--line)"
          width="636"
          x="2"
          y="2"
        />

        {/* 上游系统电源 */}
        <circle cx="68" cy="96" fill="var(--surface-soft)" r="26" stroke="#0284c7" strokeWidth="2.5" />
        <text fill="#0284c7" fontSize="12" fontWeight="800" textAnchor="middle" x="68" y="93">
          {input.hvVoltageKv} kV
        </text>
        <text fill="var(--text-muted)" fontSize="10" textAnchor="middle" x="68" y="109">
          Sd={input.upstreamMva}MVA
        </text>
        <text fill="var(--text)" fontSize="11" fontWeight="700" textAnchor="middle" x="68" y="140">
          系统电源
        </text>
        <text fill="var(--text-muted)" fontSize="10" textAnchor="middle" x="68" y="156">
          X*={xSys.toFixed(3)}
        </text>

        {/* 高压进线电缆 */}
        <line stroke="#0284c7" strokeWidth="3" x1="94" x2="220" y1="96" y2="96" />
        <rect fill="var(--surface-subtle)" height="32" rx="6" stroke="var(--line-strong)" width="96" x="110" y="54" />
        <text fill="var(--text)" fontSize="10.5" fontWeight="700" textAnchor="middle" x="158" y="68">
          高压电缆 {input.cableKm}km
        </text>
        <text fill="var(--text-muted)" fontSize="10" textAnchor="middle" x="158" y="81">
          X*={xLine.toFixed(3)}
        </text>

        {/* 高压母线与 F1 节点 */}
        <line stroke="#0284c7" strokeWidth="4.5" x1="220" x2="220" y1="54" y2="140" />
        <text fill="var(--text)" fontSize="11" fontWeight="700" textAnchor="middle" x="220" y="42">
          高压母线
        </text>
        {f1Active && (
          <g>
            <path d="M 220 140 L 210 162 L 222 162 L 214 184" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            <rect className={styles.svgDangerRect} height="34" rx="6" width="142" x="150" y="176" />
            <text className={styles.svgDangerText} fontSize="10.5" fontWeight="700" textAnchor="middle" x="221" y="191">
              F1 短路点 · Ik3={ik3.toFixed(2)}kA
            </text>
            <text className={styles.svgDangerText} fontSize="9.5" textAnchor="middle" x="221" y="204">
              峰值 ip={ip.toFixed(2)} kA
            </text>
          </g>
        )}

        {/* 配电变压器 */}
        <line stroke="#0284c7" strokeWidth="2.5" x1="220" x2="316" y1="96" y2="96" />
        <circle cx="338" cy="96" fill="var(--surface-soft)" r="22" stroke="#0284c7" strokeWidth="2.2" />
        <circle cx="366" cy="96" fill="none" r="22" stroke="#0284c7" strokeWidth="2.2" />
        <text fill="var(--text)" fontSize="11" fontWeight="700" textAnchor="middle" x="352" y="54">
          Dyn11 {input.transformerKva} kVA
        </text>
        <text fill="var(--text-muted)" fontSize="10" textAnchor="middle" x="352" y="68">
          Uk={input.ukPercent}% · X*={xTrans.toFixed(3)}
        </text>

        {/* 低压 0.4kV 母线与 F2 节点 */}
        <line stroke={f1Active ? "var(--line-strong)" : "#0284c7"} strokeWidth="2.5" x1="388" x2="482" y1="96" y2="96" />
        <line stroke={f1Active ? "var(--line-strong)" : "#0284c7"} strokeWidth="5" x1="482" x2="482" y1="54" y2="140" />
        <text fill="var(--text)" fontSize="11" fontWeight="700" textAnchor="middle" x="482" y="42">
          0.4 kV 低压母线
        </text>
        {!f1Active && (
          <g>
            <path d="M 482 140 L 472 162 L 484 162 L 476 184" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            <rect className={styles.svgDangerRect} height="34" rx="6" width="166" x="420" y="176" />
            <text className={styles.svgDangerText} fontSize="10.5" fontWeight="700" textAnchor="middle" x="503" y="191">
              F2 短路点 · Ik3={ik3.toFixed(1)} kA
            </text>
            <text className={styles.svgDangerText} fontSize="9.5" textAnchor="middle" x="503" y="204">
              峰值 ip={ip.toFixed(1)} kA
            </text>
          </g>
        )}

        {/* 下游馈线 */}
        <line stroke="var(--line-strong)" strokeDasharray="4 4" strokeWidth="2" x1="482" x2="594" y1="78" y2="78" />
        <line stroke="var(--line-strong)" strokeDasharray="4 4" strokeWidth="2" x1="482" x2="594" y1="114" y2="114" />
        <text fill="var(--text-muted)" fontSize="10" x="506" y="71">
          出线回路 1
        </text>
        <text fill="var(--text-muted)" fontSize="10" x="506" y="107">
          出线回路 2
        </text>
      </svg>
    </div>
  );
}

/** 2. 建筑物防雷滚球保护范围动态示意图 */
export function LightningRollingSphereSvg({
  input,
  hr,
  hEff,
  r0,
  rx,
}: {
  input: LightningInput;
  hr: number;
  hEff: number;
  r0: number;
  rx: number;
}) {
  const groundY = 186;
  const maxSpanM = Math.max(hr * 1.15, r0 * 2.2, 60);
  const scale = 140 / Math.max(hr, hEff, 30);
  const rodX = input.mode === "single" ? 320 : 250;
  const rod2X = 390;
  const rodTopY = groundY - hEff * scale;
  const targetY = groundY - Math.min(input.targetHeight, hEff) * scale;
  const rxPx = Math.min(200, Math.max(24, (rx / maxSpanM) * 420));
  const r0Px = Math.min(250, Math.max(30, (r0 / maxSpanM) * 420));

  return (
    <div className={styles.svgWrap}>
      <svg
        aria-label="防雷滚球法保护范围剖面示意图"
        className={styles.svgResponsive}
        role="img"
        viewBox="0 0 640 220"
      >
        <rect
          fill="var(--surface)"
          height="216"
          rx="10"
          stroke="var(--line)"
          width="636"
          x="2"
          y="2"
        />

        {/* 滚球虚拟圆 */}
        <circle
          cx={rodX - r0Px * 0.55}
          cy={groundY - hr * scale}
          fill="color-mix(in srgb, #0284c7 8%, transparent)"
          r={hr * scale}
          stroke="#0284c7"
          strokeDasharray="5 4"
          strokeWidth="1.5"
        />
        <text fill="#0284c7" fontSize="10.5" fontWeight="700" x="26" y="34">
          滚球半径 hr = {hr} m（{input.category}类防雷）
        </text>

        {/* 保护包络阴影 */}
        <path
          d={
            input.mode === "single"
              ? `M ${rodX - r0Px} ${groundY} Q ${rodX - r0Px * 0.45} ${groundY - hEff * scale * 0.35} ${rodX} ${rodTopY} Q ${rodX + r0Px * 0.45} ${groundY - hEff * scale * 0.35} ${rodX + r0Px} ${groundY} Z`
              : `M ${rodX - r0Px * 0.8} ${groundY} Q ${rodX - r0Px * 0.35} ${groundY - hEff * scale * 0.35} ${rodX} ${rodTopY} Q 320 ${rodTopY + 26} ${rod2X} ${rodTopY} Q ${rod2X + r0Px * 0.35} ${groundY - hEff * scale * 0.35} ${rod2X + r0Px * 0.8} ${groundY} Z`
          }
          fill="color-mix(in srgb, #0284c7 14%, var(--surface))"
          stroke="#0284c7"
          strokeWidth="2"
        />

        {/* 被保护高度辅助线与建筑示意 */}
        <line stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.5" x1="80" x2="560" y1={targetY} y2={targetY} />
        <rect
          fill="color-mix(in srgb, #f59e0b 18%, var(--surface))"
          height={groundY - targetY}
          stroke="#d97706"
          strokeWidth="1.5"
          width="48"
          x={rodX + rxPx * 0.48}
          y={targetY}
        />
        <text fill="#d97706" fontSize="10" fontWeight="700" x={rodX + rxPx * 0.48 + 54} y={targetY + 14}>
          被保护物 hx={input.targetHeight}m
        </text>

        {/* 接闪杆 */}
        <line stroke="var(--text)" strokeWidth="3.5" x1={rodX} x2={rodX} y1={rodTopY} y2={groundY} />
        <circle cx={rodX} cy={rodTopY} fill="#dc2626" r="4" />
        <text fill="var(--text)" fontSize="10.5" fontWeight="700" textAnchor="middle" x={rodX} y={rodTopY - 10}>
          h={hEff}m
        </text>

        {input.mode === "double" && (
          <>
            <line stroke="var(--text)" strokeWidth="3.5" x1={rod2X} x2={rod2X} y1={rodTopY} y2={groundY} />
            <circle cx={rod2X} cy={rodTopY} fill="#dc2626" r="4" />
            <text fill="var(--text)" fontSize="10.5" fontWeight="700" textAnchor="middle" x={rod2X} y={rodTopY - 10}>
              D={input.rodSpacing}m
            </text>
          </>
        )}

        {/* 地面与半径标尺 */}
        <line stroke="var(--text-soft)" strokeWidth="2" x1="20" x2="620" y1={groundY} y2={groundY} />
        <text fill="var(--text)" fontSize="10.5" fontWeight="700" textAnchor="middle" x="320" y="206">
          地面保护半径 r0 = {r0.toFixed(2)} m · hx 处保护半径 rx = {rx.toFixed(2)} m
        </text>
      </svg>
    </div>
  );
}

/** 3. 热轧型钢截面几何标注示意图（结构工程 #9a3412） */
export function SteelSectionSvg({ section }: { section: SteelSectionSample }) {
  const isAngle = section.series === "角钢";
  const isChannel = section.series === "槽钢";
  return (
    <div className={styles.svgWrap}>
      <svg
        aria-label={`${section.code} 截面尺寸标注示意图`}
        className={styles.svgResponsive}
        role="img"
        viewBox="0 0 360 216"
      >
        <rect
          fill="var(--surface)"
          height="212"
          rx="10"
          stroke="var(--line)"
          width="356"
          x="2"
          y="2"
        />
        {/* 主轴虚线 */}
        <line stroke="var(--line-strong)" strokeDasharray="4 3" strokeWidth="1.2" x1="40" x2="320" y1="108" y2="108" />
        <line stroke="var(--line-strong)" strokeDasharray="4 3" strokeWidth="1.2" x1="170" x2="170" y1="22" y2="194" />
        <text fill="var(--text-muted)" fontSize="10" x="44" y="103">
          x - x
        </text>
        <text fill="var(--text-muted)" fontSize="10" x="176" y="34">
          y - y
        </text>

        {/* 型钢轮廓 */}
        {isAngle ? (
          <path
            d="M 125 46 L 143 46 L 143 152 L 235 152 L 235 170 L 125 170 Z"
            fill="color-mix(in srgb, #9a3412 18%, var(--surface))"
            stroke="#9a3412"
            strokeWidth="2.5"
          />
        ) : isChannel ? (
          <path
            d="M 130 42 L 210 42 L 210 58 L 146 58 L 146 158 L 210 158 L 210 174 L 130 174 Z"
            fill="color-mix(in srgb, #9a3412 18%, var(--surface))"
            stroke="#9a3412"
            strokeWidth="2.5"
          />
        ) : (
          <path
            d="M 110 42 L 230 42 L 230 58 L 178 58 L 178 158 L 230 158 L 230 174 L 110 174 L 110 158 L 162 158 L 162 58 L 110 58 Z"
            fill="color-mix(in srgb, #9a3412 18%, var(--surface))"
            stroke="#9a3412"
            strokeWidth="2.5"
          />
        )}

        {/* 尺寸标注 */}
        <line stroke="var(--text-soft)" strokeWidth="1.2" x1="88" x2="88" y1="42" y2="174" />
        <text fill="var(--text)" fontSize="10.5" fontWeight="700" textAnchor="middle" x="64" y="112">
          h={section.h}
        </text>
        <line stroke="var(--text-soft)" strokeWidth="1.2" x1="110" x2="230" y1="26" y2="26" />
        <text fill="var(--text)" fontSize="10.5" fontWeight="700" textAnchor="middle" x="170" y="20">
          b={section.b} mm
        </text>
        <text fill="#9a3412" fontSize="10.5" fontWeight="700" x="248" y="88">
          t1={section.t1} mm
        </text>
        <text fill="#9a3412" fontSize="10.5" fontWeight="700" x="248" y="106">
          t2={section.t2} mm
        </text>
        <text fill="var(--text-muted)" fontSize="10" x="248" y="132">
          Wx={section.wxCm3} cm³
        </text>
        <text fill="var(--text-muted)" fontSize="10" x="248" y="148">
          ix={section.ixRadiusCm} cm
        </text>
      </svg>
    </div>
  );
}

/** 4. 单跨梁内力简图与矩形配筋剖面双联 SVG */
export function BeamAndRcSectionSvg({
  input,
  mMax,
  vMax,
  xi,
  xiB,
  overReinforced,
}: {
  input: BeamRcInput;
  mMax: number;
  vMax: number;
  xi: number;
  xiB: number;
  overReinforced: boolean;
}) {
  const isCantilever = input.supportType === "cantilever";
  const compHeight = Math.min(82, Math.max(12, (xi / Math.max(xiB, 0.5)) * 54));

  return (
    <div className={styles.svgWrap}>
      <svg
        aria-label="单跨梁弯矩简图与矩形梁受弯配筋剖面示意图"
        className={styles.svgResponsive}
        role="img"
        viewBox="0 0 640 220"
      >
        <rect
          fill="var(--surface)"
          height="216"
          rx="10"
          stroke="var(--line)"
          width="636"
          x="2"
          y="2"
        />

        {/* 左半部：梁受力与弯矩抛物线 */}
        <text fill="var(--text)" fontSize="11.5" fontWeight="700" x="24" y="28">
          1. 梁受力与控制弯矩简图（L = {input.spanM.toFixed(1)} m）
        </text>
        {/* 均布荷载箭头 */}
        <line stroke="#9a3412" strokeWidth="1.8" x1="48" x2="368" y1="48" y2="48" />
        {[48, 112, 176, 240, 304, 368].map((x) => (
          <line key={x} stroke="#9a3412" strokeWidth="1.5" x1={x} x2={x} y1="48" y2="68" />
        ))}
        <text fill="#9a3412" fontSize="10" fontWeight="700" textAnchor="middle" x="208" y="42">
          q = {input.qKnM} kN/m
        </text>
        {/* 梁体与支座 */}
        <line stroke="var(--text)" strokeWidth="4" x1="48" x2="368" y1="74" y2="74" />
        {isCantilever ? (
          <line stroke="var(--text)" strokeWidth="4" x1="48" x2="48" y1="54" y2="96" />
        ) : (
          <>
            <polygon fill="var(--text-soft)" points="48,76 38,92 58,92" />
            <polygon fill="var(--text-soft)" points="368,76 358,92 378,92" />
          </>
        )}

        {/* 弯矩包络 */}
        <line stroke="var(--line-strong)" strokeWidth="1.5" x1="48" x2="368" y1="128" y2="128" />
        <path
          d={
            isCantilever
              ? "M 48 128 L 48 192 Q 160 154 368 128 Z"
              : "M 48 128 Q 208 212 368 128 Z"
          }
          fill="color-mix(in srgb, #9a3412 18%, var(--surface))"
          stroke="#9a3412"
          strokeWidth="2"
        />
        <text fill="var(--text)" fontSize="10.5" fontWeight="700" textAnchor="middle" x="208" y="198">
          Mmax = {mMax.toFixed(1)} kN·m · Vmax = {vMax.toFixed(1)} kN
        </text>

        {/* 分割线 */}
        <line stroke="var(--line)" strokeDasharray="4 4" x1="406" x2="406" y1="18" y2="202" />

        {/* 右半部：矩形截面配筋剖面 */}
        <text fill="var(--text)" fontSize="11.5" fontWeight="700" x="424" y="28">
          2. 截面受弯剖面 ({input.bMm}×{input.hMm})
        </text>
        <rect
          fill="var(--surface-soft)"
          height="124"
          rx="4"
          stroke="var(--text)"
          strokeWidth="2"
          width="86"
          x="456"
          y="48"
        />
        {/* 受压区阴影 */}
        <rect
          fill={overReinforced ? "color-mix(in srgb, #dc2626 32%, transparent)" : "color-mix(in srgb, #9a3412 26%, transparent)"}
          height={compHeight}
          width="82"
          x="458"
          y="50"
        />
        {/* 纵筋点 */}
        {[472, 499, 526].map((cx) => (
          <circle
            key={cx}
            cx={cx}
            cy={overReinforced ? 156 : 158}
            fill={overReinforced ? "#dc2626" : "#9a3412"}
            r="4.5"
          />
        ))}
        <text fill="var(--text-muted)" fontSize="10" x="554" y="72">
          受压区 x=ξh0
        </text>
        <text fill={overReinforced ? "#dc2626" : "#9a3412"} fontSize="10.5" fontWeight="700" x="554" y="90">
          ξ={xi.toFixed(3)} {overReinforced ? ">" : "≤"} ξb({xiB})
        </text>
        <text fill="var(--text-muted)" fontSize="10" x="554" y="162">
          {overReinforced ? "超筋阻断!" : "受拉纵筋 As"}
        </text>
        <text fill="var(--text)" fontSize="10" fontWeight="600" textAnchor="middle" x="499" y="192">
          {input.concreteGrade} / {input.rebarGrade}
        </text>
      </svg>
    </div>
  );
}
