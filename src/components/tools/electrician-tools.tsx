"use client";

import {
  AcPowerCurrentTool,
  LoadDemandSummaryTool,
  PowerFactorCompensationTool,
} from "./electrician/power-tools";

export function ElectricianTools({ toolId }: { toolId: string }) {
  if (toolId === "ac-power-current") return <AcPowerCurrentTool />;
  if (toolId === "load-demand-summary") return <LoadDemandSummaryTool />;
  if (toolId === "power-factor-compensation") return <PowerFactorCompensationTool />;
  return null;
}
