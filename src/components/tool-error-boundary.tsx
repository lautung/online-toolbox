"use client";

import { Component, Fragment, type ReactNode } from "react";
import type { Messages } from "@/i18n/messages";
import {
  captureToolError,
  createToolErrorBoundaryState,
  resetToolError,
  syncToolErrorBoundary,
  type ToolErrorBoundaryState,
} from "@/lib/error-boundary";
import { ToolError } from "./tools/shared";

export interface ToolErrorBoundaryProps {
  toolId: string;
  messages: Messages["toolError"];
  children: ReactNode;
}

export function ToolErrorFallback({
  errorDetail,
  messages,
  onReset,
  onReload,
}: {
  errorDetail: string | null;
  messages: Messages["toolError"];
  onReset: () => void;
  onReload: () => void;
}) {
  return (
    <div className="tool-panel" data-tool-error-boundary="true">
      <ToolError>
        <strong>{messages.title}</strong>{" "}
        <span>{errorDetail ? errorDetail : messages.fallbackMessage}</span>
      </ToolError>
      <p>{messages.body}</p>
      <div className="tool-actions">
        <button className="primary-button" onClick={onReset} type="button">
          {messages.resetTool}
        </button>
        <button className="secondary-button" onClick={onReload} type="button">
          {messages.reloadPage}
        </button>
      </div>
    </div>
  );
}

/**
 * Isolates rendering and hydration failures to the active tool area so the
 * shared shell, navigation, and interface-language switcher remain usable.
 */
export class ToolErrorBoundary extends Component<ToolErrorBoundaryProps, ToolErrorBoundaryState> {
  constructor(props: ToolErrorBoundaryProps) {
    super(props);
    this.state = createToolErrorBoundaryState(props.toolId);
  }

  static getDerivedStateFromError(error: unknown): Partial<ToolErrorBoundaryState> {
    const captured = captureToolError(createToolErrorBoundaryState(""), error, "");
    return {
      hasError: captured.hasError,
      errorMessage: captured.errorMessage,
    };
  }

  static getDerivedStateFromProps(
    nextProps: ToolErrorBoundaryProps,
    prevState: ToolErrorBoundaryState
  ): ToolErrorBoundaryState | null {
    const nextState = syncToolErrorBoundary(prevState, nextProps.toolId);
    return nextState === prevState ? null : nextState;
  }

  private handleReset = () => {
    this.setState((prev) => resetToolError(prev));
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ToolErrorFallback
          errorDetail={this.state.errorMessage}
          messages={this.props.messages}
          onReload={this.handleReload}
          onReset={this.handleReset}
        />
      );
    }

    return <Fragment key={this.state.resetCount}>{this.props.children}</Fragment>;
  }
}
