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
const ShortCircuitCurrentTool = dynamic(() =>
  import("./electrical/short-circuit-tools").then((mod) => mod.ShortCircuitCurrentTool),
);
const LvEarthFaultLoopTool = dynamic(() =>
  import("./electrical/short-circuit-tools").then((mod) => mod.LvEarthFaultLoopTool),
);
const ThermalStabilitySizingTool = dynamic(() =>
  import("./electrical/short-circuit-tools").then((mod) => mod.ThermalStabilitySizingTool),
);
const UpsEpsSizingTool = dynamic(() =>
  import("./electrical/emergency-power-tools").then((mod) => mod.UpsEpsSizingTool),
);
const BatteryBackupSizingTool = dynamic(() =>
  import("./electrical/emergency-power-tools").then((mod) => mod.BatteryBackupSizingTool),
);
const DieselGeneratorSizingTool = dynamic(() =>
  import("./electrical/emergency-power-tools").then((mod) => mod.DieselGeneratorSizingTool),
);

const ELECTRICAL_TOOL_COMPONENTS: Readonly<Record<string, ComponentType>> = {
  "power-load-classification": PowerLoadClassificationTool,
  "binomial-demand-load": BinomialDemandLoadTool,
  "transformer-sizing-loss": TransformerSizingLossTool,
  "short-circuit-current": ShortCircuitCurrentTool,
  "lv-earth-fault-loop": LvEarthFaultLoopTool,
  "thermal-stability-sizing": ThermalStabilitySizingTool,
  "ups-eps-sizing": UpsEpsSizingTool,
  "battery-backup-sizing": BatteryBackupSizingTool,
  "diesel-generator-sizing": DieselGeneratorSizingTool,
};

export function ElectricalTools({ toolId }: { toolId: string }) {
  const ToolComponent = ELECTRICAL_TOOL_COMPONENTS[toolId];
  return ToolComponent ? <ToolComponent /> : null;
}
