import { Component } from "react";

export default class AppErrorBoundary extends Component {
  state = { error: null, componentStack: "" };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Application render failed:", error, info.componentStack);
    this.setState({ componentStack: info.componentStack || "" });
  }

  render() {
    if (this.state.error) {
      return (
        <main className="mx-auto mt-20 max-w-2xl rounded-lg border border-red-300 bg-red-50 p-6 text-red-950">
          <h1 className="mb-2 text-xl font-bold">The page could not be loaded</h1>
          <p>{this.state.error.message}</p>
          {this.state.componentStack && (
            <pre className="mt-4 overflow-auto whitespace-pre-wrap text-xs">
              {this.state.componentStack}
            </pre>
          )}
        </main>
      );
    }

    return this.props.children;
  }
}
