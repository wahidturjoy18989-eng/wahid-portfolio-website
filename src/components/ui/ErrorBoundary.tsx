import {Component, type ErrorInfo, type ReactNode} from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level safety boundary preventing unexpected runtime render exceptions
 * from collapsing the viewport into an empty white screen.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error caught by ErrorBoundary:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="min-h-screen w-full bg-[#0A0A0C] text-white flex items-center justify-center px-6 py-12"
      >
        <div className="w-full max-w-md bg-[#111114] border-2 border-white shadow-[6px_6px_0_#E6FF00] p-7 space-y-5">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#E6FF00]">
            Wahid · WebCraft Africa
          </p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white">
            Something interrupted the view.
          </h1>
          <p className="text-sm text-[#C9C9CE] leading-relaxed">
            A display component encountered an unexpected error. Reload the page to restore the site cleanly.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#E6FF00] text-[#0A0A0C] border-2 border-white shadow-[4px_4px_0_#FFFFFF] font-display font-bold text-sm cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }
}
