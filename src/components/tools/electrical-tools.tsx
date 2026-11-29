"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const PowerLoadClassificationTool = dynamic(() =>
  import("./electrical/load-transformer-tools").then((mod) => mod.PowerLoadClassificationTool),
);
const BinomialDemandLoadTool = dynamic(() =>
  import("./electrical/load-transformer-tools").then((mod) => mod.BinomialDemandLoadTool),
);
const TransformerSizingLossTool = dynamic(() =>
  import("./electrical/load-transformer-tools").then((mod) => mod.TransformerSizingLossTool),
);

const ELECTRICAL_TOOL_COMPONENTS: Readonly<Record<string, ComponentType>> = {
  "power-load-classification": PowerLoadClassificationTool,
  "binomial-demand-load": BinomialDemandLoadTool,
  "transformer-sizing-loss": TransformerSizingLossTool,
};

export function ElectricalTools({ toolId }: { toolId: string }) {
  const ToolComponent = ELECTRICAL_TOOL_COMPONENTS[toolId];
  return ToolComponent ? <ToolComponent /> : null;
}
