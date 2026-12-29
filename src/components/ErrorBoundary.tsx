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
          <div className="max-w-md w-full tech-pod-royal tech-chamfer tech-brackets p-8 text-center">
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
              className="btn-razor btn-razor-md btn-razor-active"
            >
              <span className="btn-razor-crest" aria-hidden="true">
                <span className="btn-razor-crest-core">
                  <span className="btn-razor-icon-inner">
                    <RefreshCw className="w-4 h-4" />
                  </span>
                </span>
              </span>
              <span className="btn-razor-link" aria-hidden="true" />
              <span className="btn-razor-wing">
                <span className="btn-razor-wing-inner">
                  <span className="btn-razor-label-text">Reload Page</span>
                </span>
              </span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
