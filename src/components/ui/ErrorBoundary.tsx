import { Component, type ErrorInfo, type ReactNode } from "react";

/** Isolates a section so a runtime error there can't blank the whole page. */
export class ErrorBoundary extends Component<{ children: ReactNode; name?: string }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[${this.props.name ?? "section"}] crashed:`, error, info.componentStack);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
