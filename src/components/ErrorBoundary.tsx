import { Component, type ErrorInfo, type ReactNode } from "react";

export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: boolean }
> {
  state = { error: false };

  static getDerivedStateFromError() {
    return { error: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Do not expose error messages or stack frames that may include personal CV data.
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <main className="container" style={{ padding: 32 }} role="alert">
        <h1>Your saved work needs attention</h1>
        <p>
          Nothing has been deleted by this screen. Open Settings to download a
          backup or recover a previous revision of your saved work.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
          <a
            className="btn btn-primary"
            href="#/settings"
            onClick={(event) => {
              event.preventDefault();
              window.location.hash = "/settings";
              window.location.reload();
            }}
          >
            Open recovery settings
          </a>
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </main>
    );
  }
}
