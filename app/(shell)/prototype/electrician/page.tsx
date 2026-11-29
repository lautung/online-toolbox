import { Lightning } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Suspense } from "react";
import { ToolIcon } from "@/components/icon";
import { ElectricianWorkspacePrototype } from "@/components/prototype/electrician-workspace-prototype";

// Three variants of the electrician workspace & schematic strategy, switchable via ?variant=, on /prototype/electrician.
export default function ElectricianPrototypePage() {
  return (
    <div className="tool-page-main" style={{ paddingBottom: 84 }}>
      <div className="tool-breadcrumb">
        <Link href="/">首页</Link>
        <ToolIcon icon="arrow-right" size={13} />
        <span>电工工具（#43 原型验证）</span>
        <ToolIcon icon="arrow-right" size={13} />
        <span>交互原型与轻量示意图方案</span>
      </div>

      <section className="tool-page-heading">
        <div className="tool-page-title-row" style={{ flexWrap: "nowrap" }}>
          <h1>电工工具工作区与轻量示意图原型（#43）</h1>
          <span
            className="icon-box"
            style={{ "--icon-color": "#16a34a" } as React.CSSProperties}
          >
            <Lightning aria-hidden="true" color="#16a34a" size={22} weight="duotone" />
          </span>
        </div>
        <p>
          基于 #41 与 #42 已拍板口径，在真实外壳布局内对比 3 套结构迥异的工作区方案（A 双栏互动 / B 置顶单列 / C 边栏矩阵），并通过 <code>?variant=A|B|C</code> 或底部悬浮条（支持键盘 <code>←</code> / <code>→</code>）切换评审。
        </p>
        <div className="tool-meta-row">
          <span className="tool-meta-chip">电工工具 (PROTOTYPE)</span>
          <span className="tool-meta-chip local">浏览器本地处理</span>
          <span className="tool-meta-chip">可切换 ?variant=A / B / C</span>
        </div>
      </section>

      <section className="tool-workspace">
        <div className="tool-workspace-header">
          <div>
            <h2>线缆参考载流量与空开配合 / 接线原理示意验证台</h2>
            <p>
              验证多参数 presets、工况切换、分级告警（正常 / 注意 / 严重）以及轻量 SVG 与结构化对照表的投入产出比。
            </p>
          </div>
        </div>
        <Suspense fallback={<div className="result-box muted">原型加载中…</div>}>
          <ElectricianWorkspacePrototype />
        </Suspense>
      </section>

      <div className="tool-footer">
        <Link className="refresh-button" href="/">
          <ToolIcon icon="arrow-left" size={14} /> 返回工具箱首页
        </Link>
      </div>
    </div>
  );
}
