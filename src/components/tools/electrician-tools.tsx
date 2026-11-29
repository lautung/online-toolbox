"use client";

import {
  CableAmpacityTool,
  ConduitTrayFillTool,
  VoltageDropTool,
} from "./electrician/cable-tools";
import {
  AcPowerCurrentTool,
  LoadDemandSummaryTool,
  PowerFactorCompensationTool,
} from "./electrician/power-tools";

export function ElectricianTools({ toolId }: { toolId: string }) {
  if (toolId === "ac-power-current") return <AcPowerCurrentTool />;
  if (toolId === "load-demand-summary") return <LoadDemandSummaryTool />;
  if (toolId === "power-factor-compensation") return <PowerFactorCompensationTool />;
  if (toolId === "cable-ampacity") return <CableAmpacityTool />;
  if (toolId === "voltage-drop") return <VoltageDropTool />;
  if (toolId === "conduit-tray-fill") return <ConduitTrayFillTool />;
  return null;
}
