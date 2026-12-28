import React from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering issue occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('JAY NEW CITY Salon ErrorBoundary:', error);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#05070B] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full salon-glass-strong rounded-xl p-8 text-center">
            <p className="font-mono-index text-xs tracking-[0.24em] uppercase text-[#F5C928] mb-3">
              JAY NEW CITY Unisex Salon
            </p>
            <h1 className="font-heading text-2xl text-white mb-3">
              Something interrupted the view
            </h1>
            <p className="text-white/75 text-sm leading-relaxed mb-6">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="btn-slant btn-slant-md"
            >
              <span className="btn-slant-icon-wing">
                <span className="btn-slant-unskew">
                  <RefreshCw className="w-4 h-4" />
                </span>
              </span>
              <span className="btn-slant-label-wing">
                <span className="btn-slant-unskew">Reload Page</span>
              </span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
