import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

/** Last line of defence: a friendly page instead of a blank screen if something unexpected breaks. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("PearlNuts: unexpected error", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center", background: "#fff9ed", color: "#123d2c" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 700 }}>Something went wrong</h1>
          <p style={{ marginTop: "0.75rem", color: "#5b675e" }}>Please refresh the page. Your cart is saved.</p>
          <button type="button" onClick={() => window.location.reload()} style={{ marginTop: "1.5rem", padding: "0.8rem 1.6rem", borderRadius: "999px", background: "#123d2c", color: "#fff9ed", fontWeight: 600 }}>
            Refresh
          </button>
        </div>
      </div>
    );
  }
}
