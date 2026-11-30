import type { Metadata } from "next";
import type { ToolDefinition } from "@/data/types";

export const NOINDEX_ROBOTS = { index: false, follow: true } as const satisfies NonNullable<
  Metadata["robots"]
>;

/** Only tools with a real executor (full/partial) are indexable; catalog-only placeholders are noindex. */
export function isToolIndexable(tool: Pick<ToolDefinition, "coverage">): boolean {
  return tool.coverage !== "catalog-only";
}

export function toolRobots(tool: Pick<ToolDefinition, "coverage">): Metadata["robots"] | undefined {
  return isToolIndexable(tool) ? undefined : NOINDEX_ROBOTS;
}
