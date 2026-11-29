"use client";

import {
  CableAmpacityTool,
  ConduitTrayFillTool,
  VoltageDropTool,
} from "./electrician/cable-tools";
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
import {
  BreakerRcdSelectorTool,
  MotorStarDeltaTool,
  TwoWaySwitchWiringTool,
} from "./electrician/protection-motor-tools";

export function ElectricianTools({ toolId }: { toolId: string }) {
  if (toolId === "ac-power-current") return <AcPowerCurrentTool />;
  if (toolId === "load-demand-summary") return <LoadDemandSummaryTool />;
  if (toolId === "power-factor-compensation") return <PowerFactorCompensationTool />;
  if (toolId === "cable-ampacity") return <CableAmpacityTool />;
  if (toolId === "voltage-drop") return <VoltageDropTool />;
  if (toolId === "conduit-tray-fill") return <ConduitTrayFillTool />;
  if (toolId === "breaker-rcd-selector") return <BreakerRcdSelectorTool />;
  if (toolId === "motor-star-delta") return <MotorStarDeltaTool />;
  if (toolId === "two-way-switch-wiring") return <TwoWaySwitchWiringTool />;
  if (toolId === "lighting-illuminance") return <LightingIlluminanceTool />;
  if (toolId === "wiring-color-grounding") return <WiringColorGroundingTool />;
  if (toolId === "ip-selv-safety") return <IpSelvSafetyTool />;
  return null;
}
