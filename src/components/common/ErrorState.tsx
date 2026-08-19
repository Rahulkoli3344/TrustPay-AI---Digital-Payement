import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Unable to Load Telemetry Data',
  message = 'Please check your connection or backend Spring Boot gateway status and try again.',
  onRetry
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center rounded-2xl bg-rose-950/20 border border-rose-800/40">
      <div className="p-3.5 rounded-2xl bg-rose-500/20 border border-rose-500/30 text-rose-400 mb-3 shadow-lg shadow-rose-500/10">
        <AlertCircle className="w-7 h-7" />
      </div>
      <h3 className="text-sm font-bold text-white tracking-tight">
        {title}
      </h3>
      <p className="text-xs text-slate-400 max-w-sm mt-1">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Request</span>
        </button>
      )}
    </div>
  );
};
