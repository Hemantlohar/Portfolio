import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('Uncaught UI error:', error, info);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="site-shell">
          <div className="container not-found" role="alert">
            <span className="eyebrow">Unexpected Error</span>
            <h1 className="section-heading">
              Something went wrong<span className="accent-mark">.</span>
            </h1>
            <p className="body-copy not-found-copy">
              The page ran into an issue while rendering. Try reloading or heading back to the home page.
            </p>
            <div className="not-found-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={this.handleReload}
              >
                Reload Page
              </button>
              <a href="/" className="btn btn-secondary">
                Go Home
              </a>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
