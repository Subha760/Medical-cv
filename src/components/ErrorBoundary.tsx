import { Component, ErrorInfo, ReactNode } from "react";

export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: boolean; message: string }
> {
  state = { error: false, message: "" };

  static getDerivedStateFromError(error: Error) {
    return {
      error: true,
      message: error?.message ? String(error.message).slice(0, 160) : "",
    };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    /* Do not log personal CV contents or stack frames that may contain draft text. */
  }

  private recover = () => {
    try {
      window.location.hash = "/settings";
    } catch {
      /* hash routing fallback */
    }
    window.location.reload();
  };

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <main
        className="container"
        style={{ padding: 32 }}
        role="alert"
        aria-live="assertive"
      >
        <h1>Your saved work needs attention</h1>
        <p>
          Nothing has been deleted. Open Settings to download a backup or
          recover the previous revision. Your drafts remain on this device.
        </p>
        {this.state.message ? (
          <p className="muted" style={{ fontSize: "0.9rem" }}>
            Technical detail (safe to share with support): {this.state.message}
          </p>
        ) : null}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={this.recover}
            autoFocus
          >
            Open recovery settings
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </div>
      </main>
    );
  }
}
