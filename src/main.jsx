import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { pageFromPath } from "./content.js";
import "./index.css";

class ErrorBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <main className="wrap section">
          <h1>Let’s try that again.</h1>
          <p className="hero-description">
            Something did not load correctly. Reload the page or get in touch
            directly.
          </p>
          <div className="hero-actions">
            <button
              className="button button-primary"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
            <a href="mailto:hetjpatel25@gmail.com" className="text-link">
              Email Het
            </a>
          </div>
        </main>
      );
    return this.props.children;
  }
}

const root = document.getElementById("root");
const app = (
  <React.StrictMode>
    <ErrorBoundary>
      <App page={pageFromPath(window.location.pathname)} />
    </ErrorBoundary>
  </React.StrictMode>
);
if (root.childElementCount) hydrateRoot(root, app);
else createRoot(root).render(app);
