"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { PrototypeSwitcher, type PrototypeVariantOption } from "@/components/prototype-switcher";
import {
  BEAM_RC_PRESETS,
  LIGHTNING_PRESETS,
  SAMPLE_STEEL_SECTIONS,
  SHORT_CIRCUIT_PRESETS,
  type DemoTabId,
} from "./engineering-prototype-data";
import { EngineeringVariantA } from "./engineering-variant-a";
import { EngineeringVariantB } from "./engineering-variant-b";
import { EngineeringVariantC } from "./engineering-variant-c";
import styles from "./engineering-prototype.module.css";

const VARIANTS: readonly PrototypeVariantOption[] = [
  { key: "A", name: "复用双栏工程台" },
  { key: "B", name: "顶置参数 + 宽幅舞台" },
  { key: "C", name: "左轨大纲 + 计算书式" },
];

const DEMO_TABS: readonly { id: DemoTabId; label: string; domain: "electrical" | "structural" | "matrix" }[] = [
  { id: "short-circuit", label: "电气 · 短路单线", domain: "electrical" },
  { id: "lightning", label: "电气 · 防雷滚球", domain: "electrical" },
  { id: "steel-catalog", label: "结构 · 型钢查表", domain: "structural" },
  { id: "beam-rc", label: "结构 · 梁弯配筋", domain: "structural" },
  { id: "svg-matrix", label: "25 工具 SVG 选型清单", domain: "matrix" },
];

export function EngineeringWorkspacePrototype() {
  const searchParams = useSearchParams();
  const rawVariant = (searchParams.get("variant") ?? "A").toUpperCase();
  const currentVariant = VARIANTS.some((v) => v.key === rawVariant) ? rawVariant : "A";

  const [activeTab, setActiveTab] = useState<DemoTabId>("short-circuit");
  const [scInput, setScInput] = useState(SHORT_CIRCUIT_PRESETS[0].value);
  const [ltInput, setLtInput] = useState(LIGHTNING_PRESETS[0].value);
  const [steelSeries, setSteelSeries] = useState("ALL");
  const [steelSearch, setSteelSearch] = useState("");
  const [minWx, setMinWx] = useState(0);
  const [selectedSectionCode, setSelectedSectionCode] = useState(SAMPLE_STEEL_SECTIONS[1].code);
  const [beamInput, setBeamInput] = useState(BEAM_RC_PRESETS[0].value);
  const [matrixFilter, setMatrixFilter] = useState<"all" | "electrical" | "structural">("all");

  const filteredSections = useMemo(() => {
    const q = steelSearch.trim().toLowerCase();
    return SAMPLE_STEEL_SECTIONS.filter((row) => {
      if (steelSeries !== "ALL" && row.series !== steelSeries) return false;
      if (row.wxCm3 < minWx) return false;
      if (q && !row.code.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [minWx, steelSearch, steelSeries]);

  const selectedSection =
    filteredSections.find((s) => s.code === selectedSectionCode) ??
    filteredSections[0] ??
    SAMPLE_STEEL_SECTIONS[0];

  const isStructural = activeTab === "steel-catalog" || activeTab === "beam-rc";

  const sharedProps = {
    activeTab,
    scInput,
    setScInput,
    ltInput,
    setLtInput,
    steelSeries,
    setSteelSeries,
    steelSearch,
    setSteelSearch,
    minWx,
    setMinWx,
    selectedSectionCode,
    setSelectedSectionCode,
    filteredSections,
    selectedSection,
    beamInput,
    setBeamInput,
    matrixFilter,
    setMatrixFilter,
  };

  return (
    <div className={`${styles.protoRoot} ${isStructural ? styles.protoRootStructural : ""}`}>
      <div className={styles.demoBar}>
        <div className={styles.tabStrip}>
          {DEMO_TABS.map((tab) => (
            <button
              className={`${styles.tabButton} ${activeTab === tab.id ? styles.tabButtonActive : ""}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              type="button"
            >
              <span
                className={styles.tabDot}
                style={{
                  background:
                    tab.domain === "electrical"
                      ? "#0284c7"
                      : tab.domain === "structural"
                        ? "#9a3412"
                        : "#475569",
                }}
              />
              {tab.label}
            </button>
          ))}
        </div>
        <span className={styles.variantSummary}>
          当前方案：<strong>{currentVariant}</strong> · 支持键盘 <code>←</code> / <code>→</code> 切换
        </span>
      </div>

      {currentVariant === "A" && <EngineeringVariantA {...sharedProps} />}
      {currentVariant === "B" && <EngineeringVariantB {...sharedProps} />}
      {currentVariant === "C" && <EngineeringVariantC {...sharedProps} />}

      <PrototypeSwitcher current={currentVariant} variants={VARIANTS} />
    </div>
  );
}
