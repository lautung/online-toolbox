"use client";

import { useSearchParams } from "next/navigation";
import { PrototypeSwitcher, type PrototypeVariantOption } from "../prototype-switcher";
import { VariantA } from "./variant-a";
import { VariantB } from "./variant-b";
import { VariantC } from "./variant-c";

// Three variants of the electrician workspace & schematic strategy, switchable via ?variant=, on /prototype/electrician.
export const ELECTRICIAN_PROTOTYPE_VARIANTS: readonly PrototypeVariantOption[] = [
  { key: "A", name: "双栏工况台·互动SVG" },
  { key: "B", name: "置顶单列·精简图/表" },
  { key: "C", name: "边栏矩阵·ROI蓝图" },
];

export function ElectricianWorkspacePrototype() {
  const searchParams = useSearchParams();
  const rawVariant = searchParams.get("variant")?.toUpperCase() ?? "A";
  const current = ELECTRICIAN_PROTOTYPE_VARIANTS.some((v) => v.key === rawVariant)
    ? rawVariant
    : "A";

  return (
    <>
      {current === "A" && <VariantA />}
      {current === "B" && <VariantB />}
      {current === "C" && <VariantC />}
      <PrototypeSwitcher current={current} variants={ELECTRICIAN_PROTOTYPE_VARIANTS} />
    </>
  );
}
