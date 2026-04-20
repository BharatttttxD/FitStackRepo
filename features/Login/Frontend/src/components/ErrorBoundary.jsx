import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("FitStack render error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            padding: 28,
            background: "#080d14",
            color: "#fff",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <h1 style={{ fontSize: 20, marginBottom: 12 }}>Something went wrong</h1>
          <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 16, fontSize: 14 }}>
            The app hit a runtime error. Check the browser console (F12) for details.
          </p>
          <pre
            style={{
              padding: 16,
              borderRadius: 12,
              background: "rgba(244,63,94,0.12)",
              color: "#fda4af",
              overflow: "auto",
              fontSize: 13,
            }}
          >
            {String(this.state.error?.message || this.state.error)}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}
