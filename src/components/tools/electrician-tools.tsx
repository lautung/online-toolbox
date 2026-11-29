"use client";

import {
  IpSelvSafetyTool,
  LightingIlluminanceTool,
  WiringColorGroundingTool,
} from "./electrician/lighting-safety-tools";
import {
  AcPowerCurrentTool,
  LoadDemandSummaryTool,
  PowerFactorCompensationTool,
} from "./electrician/power-tools";

export function ElectricianTools({ toolId }: { toolId: string }) {
  if (toolId === "ac-power-current") return <AcPowerCurrentTool />;
  if (toolId === "load-demand-summary") return <LoadDemandSummaryTool />;
  if (toolId === "power-factor-compensation") return <PowerFactorCompensationTool />;
  if (toolId === "lighting-illuminance") return <LightingIlluminanceTool />;
  if (toolId === "wiring-color-grounding") return <WiringColorGroundingTool />;
  if (toolId === "ip-selv-safety") return <IpSelvSafetyTool />;
  return null;
}
