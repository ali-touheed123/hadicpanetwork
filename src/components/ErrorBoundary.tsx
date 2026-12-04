import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#11100E] text-[#F3EDE6] flex items-center justify-center p-6">
          <div className="max-w-[540px] w-full rounded-2xl border border-white/15 bg-[#191714] p-7">
            <div className="w-10 h-10 rounded-full bg-[#DD5036]/15 text-[#DD5036] flex items-center justify-center mb-4">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#F3EDE6]">
              {this.props.fallbackTitle || 'Console Recovery'}
            </h2>
            <p className="mt-2 text-sm text-[#EAE3DB]/78 leading-relaxed">
              Something interrupted this workspace view. You can reload cleanly or return to the homepage.
            </p>
            <div className="mt-4 p-3 rounded-lg bg-black/35 border border-white/10 text-xs font-mono text-[#EAE3DB]/70 break-all max-h-32 overflow-y-auto">
              {this.state.errorMessage}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DD5036] hover:bg-[#c8432b] text-[#141414] text-sm font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Workspace</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/25 text-[#F3EDE6] hover:border-[#DD5036] text-sm font-medium transition-colors"
              >
                Back to Public Site
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
