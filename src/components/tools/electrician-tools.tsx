"use client";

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
  if (toolId === "breaker-rcd-selector") return <BreakerRcdSelectorTool />;
  if (toolId === "motor-star-delta") return <MotorStarDeltaTool />;
  if (toolId === "two-way-switch-wiring") return <TwoWaySwitchWiringTool />;
  return null;
}
