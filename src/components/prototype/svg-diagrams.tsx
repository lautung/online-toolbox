"use client";

/**
 * PROTOTYPE ONLY — 轻量 SVG 原理示意组件。
 * 全部采用纯 JSX 内联 SVG + viewBox 自适应，不引入外部图表库，支持亮/暗双主题。
 */

export function DualSwitchInteractiveSvg({
  s1Top,
  s2Top,
  hasMid,
  midCross,
  faultNeutralSwitched,
  onToggleS1,
  onToggleS2,
  onToggleMid,
}: {
  s1Top: boolean;
  s2Top: boolean;
  hasMid: boolean;
  midCross: boolean;
  faultNeutralSwitched: boolean;
  onToggleS1: () => void;
  onToggleS2: () => void;
  onToggleMid: () => void;
}) {
  // 计算从 S1 公共端经双联线/中途开关到 S2 公共端的导通状态
  const s1Out = s1Top ? "top" : "bot";
  const midOut = hasMid
    ? midCross
      ? s1Out === "top"
        ? "bot"
        : "top"
      : s1Out
    : s1Out;
  const s2In = s2Top ? "top" : "bot";
  const isCircuitClosed = midOut === s2In;
  // 故障模式（零线误入开关）：开灯与正常相同，但关灯后灯座仍挂着 L 火线！
  const lampLit = isCircuitClosed;
  const lampHasLivePotential = !faultNeutralSwitched ? lampLit : true;

  const liveColor = "#dc2626"; // L 火线：红
  const neutralColor = "#0284c7"; // N 中性线：淡蓝
  const peColor = "#16a34a"; // PE 保护导体：黄绿主色
  const deadColor = "#94a3b8";

  const topLine1Active = !faultNeutralSwitched && s1Top;
  const botLine1Active = !faultNeutralSwitched && !s1Top;
  const topLine2Active = !faultNeutralSwitched && midOut === "top";
  const botLine2Active = !faultNeutralSwitched && midOut === "bot";

  const s1FeedColor = faultNeutralSwitched ? neutralColor : liveColor;

  return (
    <svg
      aria-label="双控与多控开关接线示意"
      role="img"
      style={{ width: "100%", height: "auto", display: "block" }}
      viewBox="0 0 640 250"
    >
      <defs>
        <pattern height="10" id="pe-stripe-proto" patternTransform="rotate(45)" patternUnits="userSpaceOnUse" width="10">
          <rect fill="#16a34a" height="10" width="5" />
          <rect fill="#facc15" height="10" width="5" x="5" />
        </pattern>
      </defs>

      {/* 背景分区 */}
      <rect fill="var(--surface)" height="246" rx="10" stroke="var(--line)" width="636" x="2" y="2" />

      {/* 电源标注 */}
      <text fill={liveColor} fontSize="12" fontWeight="700" x="18" y="64">
        L 相线 (红)
      </text>
      <text fill={neutralColor} fontSize="12" fontWeight="700" x="18" y="196">
        N 中性线 (淡蓝)
      </text>
      <text fill={peColor} fontSize="12" fontWeight="700" x="18" y="226">
        PE 保护导体 (黄绿)
      </text>

      {/* 上方主干线：正常进开关的是 L，故障时误把 N 接入开关 */}
      {!faultNeutralSwitched ? (
        <path d="M 96 60 L 118 60 L 118 85 L 154 85" fill="none" stroke={liveColor} strokeWidth="3.5" />
      ) : (
        <>
          {/* 故障：L 直接进灯座！N 进开关 */}
          <path d="M 96 60 L 535 60 L 535 96" fill="none" stroke={liveColor} strokeDasharray="6 3" strokeWidth="3.5" />
          <path d="M 96 192 L 116 192 L 116 85 L 154 85" fill="none" stroke={neutralColor} strokeWidth="3" />
          <rect fill="#fef2f2" height="22" rx="5" stroke="#dc2626" width="218" x="206" y="12" />
          <text fill="#b91c1c" fontSize="11" fontWeight="700" x="214" y="27">
            错误示例：L 直接入灯座，关灯仍带电！
          </text>
        </>
      )}

      {/* 开关 S1 */}
      <g onClick={onToggleS1} style={{ cursor: "pointer" }}>
        <rect
          fill="var(--surface-soft)"
          height="78"
          rx="8"
          stroke={faultNeutralSwitched ? "#dc2626" : "var(--line-strong)"}
          strokeWidth="1.5"
          width="84"
          x="140"
          y="46"
        />
        <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="182" y="140">
          S1 单开双控 (点击)
        </text>
        <circle cx="154" cy="85" fill={s1FeedColor} r="4.5" />
        <circle cx="208" cy="64" fill={topLine1Active ? liveColor : deadColor} r="4" />
        <circle cx="208" cy="106" fill={botLine1Active ? liveColor : deadColor} r="4" />
        <line
          stroke={s1FeedColor}
          strokeLinecap="round"
          strokeWidth="4"
          x1="154"
          x2="208"
          y1="85"
          y2={s1Top ? 64 : 106}
        />
      </g>

      {/* S1 到 中途开关（或直接到 S2）双联跳线 */}
      <line
        stroke={topLine1Active ? liveColor : faultNeutralSwitched ? neutralColor : "#d97706"}
        strokeDasharray={topLine1Active ? undefined : "5 3"}
        strokeWidth="3"
        x1="208"
        x2={hasMid ? 286 : 392}
        y1="64"
        y2="64"
      />
      <line
        stroke={botLine1Active ? liveColor : faultNeutralSwitched ? neutralColor : "#d97706"}
        strokeDasharray={botLine1Active ? undefined : "5 3"}
        strokeWidth="3"
        x1="208"
        x2={hasMid ? 286 : 392}
        y1="106"
        y2="106"
      />

      {/* 可选：中途开关 */}
      {hasMid && (
        <g onClick={onToggleMid} style={{ cursor: "pointer" }}>
          <rect
            fill="var(--surface-soft)"
            height="78"
            rx="8"
            stroke="var(--line-strong)"
            strokeWidth="1.5"
            width="82"
            x="278"
            y="46"
          />
          <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="319" y="140">
            中途开关 ({midCross ? "交叉" : "直通"})
          </text>
          <circle cx="290" cy="64" fill={topLine1Active ? liveColor : deadColor} r="4" />
          <circle cx="290" cy="106" fill={botLine1Active ? liveColor : deadColor} r="4" />
          <circle cx="348" cy="64" fill={topLine2Active ? liveColor : deadColor} r="4" />
          <circle cx="348" cy="106" fill={botLine2Active ? liveColor : deadColor} r="4" />
          <line
            stroke={topLine1Active ? liveColor : "#d97706"}
            strokeWidth="3"
            x1="290"
            x2="348"
            y1="64"
            y2={midCross ? 106 : 64}
          />
          <line
            stroke={botLine1Active ? liveColor : "#d97706"}
            strokeWidth="3"
            x1="290"
            x2="348"
            y1="106"
            y2={midCross ? 64 : 106}
          />
        </g>
      )}

      {/* 中途开关到 S2 */}
      {hasMid && (
        <>
          <line
            stroke={topLine2Active ? liveColor : faultNeutralSwitched ? neutralColor : "#d97706"}
            strokeDasharray={topLine2Active ? undefined : "5 3"}
            strokeWidth="3"
            x1="348"
            x2="392"
            y1="64"
            y2="64"
          />
          <line
            stroke={botLine2Active ? liveColor : faultNeutralSwitched ? neutralColor : "#d97706"}
            strokeDasharray={botLine2Active ? undefined : "5 3"}
            strokeWidth="3"
            x1="348"
            x2="392"
            y1="106"
            y2="106"
          />
        </>
      )}

      {/* 开关 S2 */}
      <g onClick={onToggleS2} style={{ cursor: "pointer" }}>
        <rect
          fill="var(--surface-soft)"
          height="78"
          rx="8"
          stroke="var(--line-strong)"
          strokeWidth="1.5"
          width="84"
          x="384"
          y="46"
        />
        <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="426" y="140">
          S2 单开双控 (点击)
        </text>
        <circle cx="394" cy="64" fill={topLine2Active ? liveColor : deadColor} r="4" />
        <circle cx="394" cy="106" fill={botLine2Active ? liveColor : deadColor} r="4" />
        <circle cx="456" cy="85" fill={lampLit && !faultNeutralSwitched ? liveColor : deadColor} r="4.5" />
        <line
          stroke={lampLit ? (faultNeutralSwitched ? neutralColor : liveColor) : "#64748b"}
          strokeLinecap="round"
          strokeWidth="4"
          x1="456"
          x2="394"
          y1="85"
          y2={s2Top ? 64 : 106}
        />
      </g>

      {/* 灯控线到灯具 */}
      <path
        d="M 456 85 L 535 85 L 535 95"
        fill="none"
        stroke={lampLit ? (faultNeutralSwitched ? neutralColor : liveColor) : deadColor}
        strokeWidth="3.5"
      />

      {/* 灯具图标 */}
      <g>
        <circle
          cx="535"
          cy="122"
          fill={lampLit ? "#fef08a" : "var(--surface-soft)"}
          r="26"
          stroke={lampLit ? "#eab308" : lampHasLivePotential ? "#dc2626" : "var(--line-strong)"}
          strokeWidth="2.5"
        />
        <text fill="#111827" fontSize="12" fontWeight="800" textAnchor="middle" x="535" y="126">
          {lampLit ? "亮" : "灭"}
        </text>
        <text
          fill={lampHasLivePotential && !lampLit ? "#dc2626" : "var(--text-soft)"}
          fontSize="11"
          fontWeight="700"
          textAnchor="middle"
          x="535"
          y="163"
        >
          {lampHasLivePotential && !lampLit ? "灯座仍带 220V！" : lampLit ? "照明得电" : "安全断电"}
        </text>
      </g>

      {/* N 线回到电源或接灯座 */}
      {!faultNeutralSwitched ? (
        <path d="M 535 148 L 535 192 L 96 192" fill="none" stroke={neutralColor} strokeWidth="3" />
      ) : (
        <path d="M 456 85 L 492 85 L 492 148 L 535 148" fill="none" stroke={neutralColor} strokeWidth="3" />
      )}

      {/* PE 黄绿保护线至灯具金属外壳 */}
      <path d="M 96 222 L 580 222 L 580 122 L 561 122" fill="none" stroke="url(#pe-stripe-proto)" strokeWidth="4" />
      <text fill="var(--text-muted)" fontSize="11" x="280" y="238">
        金属灯具外壳接 PE（黄绿双色），严禁与 N 混用
      </text>
    </svg>
  );
}

export function StarDeltaSchematicSvg({
  stage,
}: {
  stage: "star" | "delta";
}) {
  const isStar = stage === "star";
  const activeColor = "#16a34a";
  const idleColor = "#94a3b8";

  return (
    <svg
      aria-label="三相电机星三角起动接线与热继电器位置示意"
      role="img"
      style={{ width: "100%", height: "auto", display: "block" }}
      viewBox="0 0 640 240"
    >
      <rect fill="var(--surface)" height="236" rx="10" stroke="var(--line)" width="636" x="2" y="2" />

      {/* 左侧主电源 + KM1 + 热继电器 */}
      <text fill="var(--text)" fontSize="12" fontWeight="700" x="22" y="34">
        380V 三相电源 (L1 / L2 / L3)
      </text>
      <line stroke="#eab308" strokeWidth="3" x1="40" x2="40" y1="48" y2="180" />
      <line stroke="#16a34a" strokeWidth="3" x1="72" x2="72" y1="48" y2="180" />
      <line stroke="#dc2626" strokeWidth="3" x1="104" x2="104" y1="48" y2="180" />

      {/* 主接触器 KM1 */}
      <rect fill="#eef4ff" height="36" rx="6" stroke="#1266f5" strokeWidth="1.8" width="96" x="24" y="70" />
      <text fill="#1e3a8a" fontSize="12" fontWeight="700" textAnchor="middle" x="72" y="92">
        KM1 主 (闭合)
      </text>

      {/* 热继电器位置对比标注 */}
      <rect fill="#fef3c7" height="44" rx="6" stroke="#d97706" strokeWidth="1.5" width="128" x="150" y="66" />
      <text fill="#92400e" fontSize="11" fontWeight="700" textAnchor="middle" x="214" y="84">
        FR1 若装主线: 1.0–1.05 IN
      </text>
      <text fill="#92400e" fontSize="11" textAnchor="middle" x="214" y="100">
        FR2 若装相内: 0.58 IN
      </text>

      {/* 绕组接线盒 */}
      <rect fill="var(--surface-soft)" height="122" rx="8" stroke="var(--line-strong)" strokeWidth="1.5" width="180" x="294" y="56" />
      <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="384" y="76">
        电机绕组端子 (6 线)
      </text>
      <text fill="var(--text-soft)" fontSize="11" textAnchor="middle" x="342" y="104">
        U1 · V1 · W1
      </text>
      <text fill="var(--text-soft)" fontSize="11" textAnchor="middle" x="426" y="104">
        W2 · U2 · V2
      </text>

      {isStar ? (
        <g>
          {/* 星形短接条 */}
          <path d="M 404 122 L 450 122" stroke={activeColor} strokeWidth="5" />
          <circle cx="406" cy="122" fill={activeColor} r="4" />
          <circle cx="427" cy="122" fill={activeColor} r="4" />
          <circle cx="448" cy="122" fill={activeColor} r="4" />
          <text fill={activeColor} fontSize="10.5" fontWeight="700" textAnchor="middle" x="384" y="152">
            Y 接：W2-U2-V2 短接 (220V)
          </text>
        </g>
      ) : (
        <g>
          {/* 角形对接 */}
          <path d="M 334 122 L 410 122" stroke={activeColor} strokeDasharray="4 2" strokeWidth="3" />
          <path d="M 354 132 L 430 132" stroke={activeColor} strokeDasharray="4 2" strokeWidth="3" />
          <path d="M 374 142 L 450 142" stroke={activeColor} strokeDasharray="4 2" strokeWidth="3" />
          <text fill="#1266f5" fontSize="10.5" fontWeight="700" textAnchor="middle" x="384" y="164">
            Δ 接：首尾相连 (相压 380V)
          </text>
        </g>
      )}

      {/* 右侧接触器状态卡 */}
      <rect
        fill={isStar ? "#dcfce7" : "var(--surface-soft)"}
        height="46"
        rx="8"
        stroke={isStar ? activeColor : idleColor}
        strokeWidth="1.5"
        width="136"
        x="486"
        y="58"
      />
      <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="554" y="79">
        KM3 星接触器
      </text>
      <text fill={isStar ? "#15803d" : "var(--text-muted)"} fontSize="11" textAnchor="middle" x="554" y="96">
        {isStar ? "吸合 (0.33 IN)" : "释放断开"}
      </text>

      <rect
        fill={!isStar ? "#eef4ff" : "var(--surface-soft)"}
        height="46"
        rx="8"
        stroke={!isStar ? "#1266f5" : idleColor}
        strokeWidth="1.5"
        width="136"
        x="486"
        y="120"
      />
      <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="554" y="141">
        KM2 角接触器
      </text>
      <text fill={!isStar ? "#1266f5" : "var(--text-muted)"} fontSize="11" textAnchor="middle" x="554" y="158">
        {!isStar ? "吸合 (0.58 IN)" : "互锁断开"}
      </text>

      <text fill="var(--text-soft)" fontSize="11" x="24" y="216">
        {isStar
          ? "当前 Y 起动阶段：起动电流与起动转矩均降至全压直接起动的 1/3（约 1.8–2.3 IN），仅限空载/轻载。"
          : "当前 Δ 运行阶段：KM3 断开且与 KM2 电气+机械双互锁，电机获全额 380V 额定出力。"}
      </text>
    </svg>
  );
}

export function GroundingSystemSvg({
  system,
}: {
  system: "TN-S" | "TN-C-S" | "TT";
}) {
  return (
    <svg
      aria-label={`${system} 接地系统拓扑示意图`}
      role="img"
      style={{ width: "100%", height: "auto", display: "block" }}
      viewBox="0 0 640 200"
    >
      <rect fill="var(--surface)" height="196" rx="10" stroke="var(--line)" width="636" x="2" y="2" />
      <rect fill="var(--surface-soft)" height="120" rx="8" stroke="var(--line-strong)" width="110" x="20" y="34" />
      <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="75" y="64">
        变压器电源
      </text>
      <text fill="var(--text-muted)" fontSize="11" textAnchor="middle" x="75" y="84">
        中性点接地 ≤4 Ω
      </text>
      <line stroke="#dc2626" strokeWidth="2.5" x1="130" x2="540" y1="52" y2="52" />
      <text fill="#dc2626" fontSize="11" fontWeight="700" x="142" y="45">
        L1 / L2 / L3 相线
      </text>

      {system === "TN-S" && (
        <>
          <line stroke="#0284c7" strokeWidth="3" x1="130" x2="540" y1="96" y2="96" />
          <text fill="#0284c7" fontSize="11" fontWeight="700" x="142" y="90">
            N 淡蓝（全程独立）
          </text>
          <line stroke="#16a34a" strokeDasharray="8 4" strokeWidth="3.5" x1="130" x2="540" y1="132" y2="132" />
          <text fill="#15803d" fontSize="11" fontWeight="700" x="142" y="150">
            PE 黄绿（全程与 N 严格分开，接设备外壳）
          </text>
        </>
      )}

      {system === "TN-C-S" && (
        <>
          <line stroke="#0284c7" strokeWidth="3.5" x1="130" x2="310" y1="112" y2="112" />
          <text fill="#0284c7" fontSize="11" fontWeight="700" x="142" y="104">
            PEN 合一（入户前）
          </text>
          <circle cx="310" cy="112" fill="#d97706" r="5" />
          <text fill="#b45309" fontSize="11" fontWeight="700" textAnchor="middle" x="310" y="84">
            总等电位分开点 + 重复接地 ≤10 Ω
          </text>
          <line stroke="#0284c7" strokeWidth="3" x1="310" x2="540" y1="98" y2="98" />
          <line stroke="#16a34a" strokeDasharray="8 4" strokeWidth="3.5" x1="310" x2="540" y1="132" y2="132" />
          <text fill="#dc2626" fontSize="11" fontWeight="700" x="342" y="152">
            分开后 N 与 PE 严禁再合并！
          </text>
        </>
      )}

      {system === "TT" && (
        <>
          <line stroke="#0284c7" strokeWidth="3" x1="130" x2="540" y1="96" y2="96" />
          <text fill="#0284c7" fontSize="11" fontWeight="700" x="142" y="90">
            N 淡蓝（仅电源侧接地）
          </text>
          <rect fill="#fef2f2" height="28" rx="5" stroke="#dc2626" width="126" x="330" y="40" />
          <text fill="#b91c1c" fontSize="11" fontWeight="700" textAnchor="middle" x="393" y="58">
            必须加装 RCD ≤30mA
          </text>
          <path d="M 480 132 L 540 132" stroke="#16a34a" strokeWidth="3.5" />
          <path d="M 480 132 L 480 166" stroke="#16a34a" strokeWidth="2.5" />
          <text fill="#15803d" fontSize="11" fontWeight="700" x="260" y="162">
            用户侧独立接地极 RA（需满足 RA × Ia ≤ 50 V）
          </text>
        </>
      )}

      <rect fill="var(--surface-soft)" height="120" rx="8" stroke="var(--line-strong)" width="76" x="540" y="34" />
      <text fill="var(--text)" fontSize="12" fontWeight="700" textAnchor="middle" x="578" y="92">
        负载设备
      </text>
      <text fill="var(--text-muted)" fontSize="10" textAnchor="middle" x="578" y="110">
        金属外壳
      </text>
    </svg>
  );
}
