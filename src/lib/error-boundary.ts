import { errorMessage } from "./format";

export interface ToolErrorBoundaryState {
  readonly hasError: boolean;
  readonly errorMessage: string | null;
  readonly toolId: string;
  readonly resetCount: number;
}

/** Creates the initial clean state for a tool-level error boundary. */
export function createToolErrorBoundaryState(toolId: string): ToolErrorBoundaryState {
  return {
    hasError: false,
    errorMessage: null,
    toolId,
    resetCount: 0,
  };
}

/** Transitions the boundary into an error state using a safe display message. */
export function captureToolError(
  state: ToolErrorBoundaryState,
  error: unknown,
  fallbackMessage: string
): ToolErrorBoundaryState {
  return {
    ...state,
    hasError: true,
    errorMessage: errorMessage(error, fallbackMessage),
  };
}

/** Clears the captured error and increments resetCount to force a fresh remount. */
export function resetToolError(state: ToolErrorBoundaryState): ToolErrorBoundaryState {
  return {
    ...state,
    hasError: false,
    errorMessage: null,
    resetCount: state.resetCount + 1,
  };
}

/**
 * Resets any captured error automatically when navigating to a different toolId;
 * returns the exact prior state reference when toolId is unchanged.
 */
export function syncToolErrorBoundary(
  state: ToolErrorBoundaryState,
  nextToolId: string
): ToolErrorBoundaryState {
  if (nextToolId === state.toolId) return state;
  return createToolErrorBoundaryState(nextToolId);
}
