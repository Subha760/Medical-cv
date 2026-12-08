import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./NavBar.css";
import AppIcon from "./AppIcon";

export default function NavBar({
  compact = false,
  onOpenTools,
}: { compact?: boolean; onOpenTools?: () => void } = {}) {
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme || "light",
  );
  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("medcv:theme", next);
    } catch {}
  }
  return (
    <header className={`nav-bar ${compact ? "nav-bar--compact" : ""}`}>
      <div className="container nav-bar__inner">
        <Link to="/" className="nav-bar__brand">
          <span className="nav-bar__mark" aria-hidden="true">
            <img
              src={`${import.meta.env.BASE_URL}medcv-logo.png`}
              width="40"
              height="40"
              alt=""
            />
            <svg viewBox="0 0 24 24" width="22" height="22">
              <rect
                x="4"
                y="3"
                width="13"
                height="18"
                rx="1.5"
                fill="var(--color-paper-raised)"
                stroke="var(--color-teal)"
                strokeWidth="1.6"
              />
              <line
                x1="7"
                y1="8"
                x2="14"
                y2="8"
                stroke="var(--color-teal)"
                strokeWidth="1.6"
              />
              <line
                x1="7"
                y1="11.5"
                x2="14"
                y2="11.5"
                stroke="var(--color-teal)"
                strokeWidth="1.6"
              />
              <circle cx="18.5" cy="16.5" r="4" fill="var(--color-amber)" />
              <line
                x1="16.9"
                y1="16.5"
                x2="20.1"
                y2="16.5"
                stroke="#fff"
                strokeWidth="1.4"
              />
              <line
                x1="18.5"
                y1="14.9"
                x2="18.5"
                y2="18.1"
                stroke="#fff"
                strokeWidth="1.4"
              />
            </svg>
          </span>
          <span className="nav-bar__wordmark">MedCV Maker</span>
        </Link>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle colour theme"
        >
          {compact ? (
            <AppIcon name={theme === "light" ? "moon" : "sun"} />
          ) : theme === "light" ? (
            "☾ Dark"
          ) : (
            "☀ Light"
          )}
        </button>
        {compact && (
          <Link className="nav-account" aria-label="Account" to="/account">
            <AppIcon name="user" />
          </Link>
        )}
        {compact ? (
          <button
            className="nav-tools"
            aria-label="Open tools"
            onClick={onOpenTools}
          >
            <AppIcon name="grid" /> <span>Tools</span>
          </button>
        ) : (
          <nav className="nav-bar__links">
            <NavLink to="/workspace" end>Daily workspace</NavLink>
            <NavLink to="/new" end>Templates</NavLink>
            <NavLink to="/saved" end>My Saved CVs</NavLink>
            <NavLink to="/cover-letter" end>Cover Letter</NavLink>
            <NavLink to="/import" end>Document studio</NavLink>
            <NavLink to="/account" end>Account</NavLink>
            <NavLink to="/settings" end>Settings</NavLink>
            <Link to="/new" className="nav-bar__cta">
              Build my CV
            </Link>
          </nav>
        )}
      </div>
      {!compact && (
        <nav className="mobile-links" aria-label="Quick navigation">
          <NavLink to="/workspace" end>Workspace</NavLink>
          <NavLink to="/settings" end>Settings</NavLink>
          <NavLink to="/new" end>Templates</NavLink>
          <NavLink to="/saved" end>Saved CVs</NavLink>
          <NavLink to="/import" end>Import</NavLink>
          <NavLink to="/account" end>Account</NavLink>
          <NavLink to="/cover-letter" end>Cover letter</NavLink>
        </nav>
      )}
    </header>
  );
}
