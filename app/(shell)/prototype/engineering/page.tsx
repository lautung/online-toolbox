import { Buildings, PlugsConnected } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Suspense } from "react";
import { ToolIcon } from "@/components/icon";
import { EngineeringWorkspacePrototype } from "@/components/prototype/engineering-workspace-prototype";

// Three variants of the electrical & structural engineering workspaces, switchable via ?variant=, on /prototype/engineering.
export default function EngineeringPrototypePage() {
  return (
    <div className="tool-page-main" style={{ paddingBottom: 84 }}>
      <div className="tool-breadcrumb">
        <Link href="/">首页</Link>
        <ToolIcon icon="arrow-right" size={13} />
        <span>电气工程 / 结构工程（#58 原型验证）</span>
        <ToolIcon icon="arrow-right" size={13} />
        <span>工作区交互与 SVG 示意图方案</span>
      </div>

      <section className="tool-page-heading">
        <div className="tool-page-title-row" style={{ flexWrap: "nowrap" }}>
          <h1>电气工程 &amp; 结构工程工作区原型（#58）</h1>
          <div style={{ display: "flex", gap: 8 }}>
            <span className="icon-box" style={{ "--icon-color": "#0284c7" } as React.CSSProperties}>
              <PlugsConnected aria-hidden="true" color="#0284c7" size={20} weight="duotone" />
            </span>
            <span className="icon-box" style={{ "--icon-color": "#9a3412" } as React.CSSProperties}>
              <Buildings aria-hidden="true" color="#9a3412" size={20} weight="duotone" />
            </span>
          </div>
        </div>
        <p>
          基于 #55 / #56 / #57 拍板口径，在真实共享外壳内对比 3 套结构布局（A 复用双栏工程台 / B 顶置参数 + 宽幅主舞台 / C 左轨大纲 + 计算书式工作台），覆盖计算类、型钢查表类与 4 类参数化纯 JSX/SVG 示意图，并通过 <code>?variant=A|B|C</code> 或底部悬浮条（<code>←</code> / <code>→</code>）切换评审。
        </p>
        <div className="tool-meta-row">
          <span className="tool-meta-chip">电气工程 (#0284c7) · 12 工具</span>
          <span className="tool-meta-chip">结构工程 (#9a3412) · 13 工具</span>
          <span className="tool-meta-chip local">浏览器本地处理</span>
        </div>
      </section>

      <section className="tool-workspace">
        <div className="tool-workspace-header">
          <div>
            <h2>工程估算交互、查表协同与纯 JSX/SVG 选型验证台</h2>
            <p>
              验证 Tier B 强条红线横幅、Tier A 常驻免责、三级 AlertStack、Tier C 溯源折叠卡、查表类与力学计算类布局及 SVG 可读性。
            </p>
          </div>
        </div>
        <Suspense fallback={<div className="result-box muted">原型加载中…</div>}>
          <EngineeringWorkspacePrototype />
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
