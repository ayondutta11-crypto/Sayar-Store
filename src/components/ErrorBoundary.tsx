import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught React application error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetStorage = () => {
    try {
      localStorage.clear();
      window.location.reload();
    } catch {
      window.location.reload();
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#141414] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#E8E2D9] shadow-xl text-center">
            <div className="w-14 h-14 bg-[#FAF4EB] text-[#C5A059] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#E8DFC8]">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h2 className="font-editorial text-2xl font-bold mb-2">Sayar Store</h2>
            <p className="text-sm text-[#6B655D] mb-6">
              An unexpected error occurred while loading this page. This can happen if stale cached browser data exists.
            </p>
            <div className="space-y-2.5">
              <button
                onClick={this.handleReload}
                className="w-full py-3 px-4 bg-[#141414] text-white rounded-xl font-semibold text-sm hover:bg-[#C5A059] hover:text-[#141414] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <button
                onClick={this.handleResetStorage}
                className="w-full py-2.5 px-4 bg-[#FAF4EB] text-[#8C6D2B] rounded-xl font-semibold text-xs hover:bg-[#F0E6D5] transition-all cursor-pointer border border-[#E8DFC8]"
              >
                Clear Local Storage & Reset
              </button>
            </div>
            {this.state.error && (
              <details className="mt-6 text-left">
                <summary className="text-[11px] font-mono text-[#8C8377] cursor-pointer hover:underline">
                  View Technical Error Details
                </summary>
                <pre className="mt-2 p-3 bg-[#141414] text-[#E8DFD5] text-[10px] font-mono rounded-xl overflow-x-auto">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
