import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 animate-pulse space-y-3">
      <div className="flex justify-between items-center">
        <div className="h-3.5 bg-slate-800 rounded w-28" />
        <div className="w-8 h-8 bg-slate-800 rounded-xl" />
      </div>
      <div className="h-8 bg-slate-800 rounded w-36" />
      <div className="h-3 bg-slate-800 rounded w-48" />
    </div>
  );
};

export const SkeletonTable: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 animate-pulse space-y-4">
      <div className="flex justify-between items-center pb-3 border-b border-slate-800">
        <div className="h-4 bg-slate-800 rounded w-48" />
        <div className="h-8 bg-slate-800 rounded w-32" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4 py-2">
          <div className="h-4 bg-slate-800 rounded w-24" />
          <div className="h-4 bg-slate-800 rounded w-32 flex-1" />
          <div className="h-4 bg-slate-800 rounded w-20" />
          <div className="h-4 bg-slate-800 rounded w-16" />
          <div className="h-6 bg-slate-800 rounded-lg w-20" />
        </div>
      ))}
    </div>
  );
};

export const SkeletonChart: React.FC = () => {
  return (
    <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 animate-pulse space-y-4">
      <div className="flex justify-between items-center">
        <div className="h-4 bg-slate-800 rounded w-40" />
        <div className="h-6 bg-slate-800 rounded w-24" />
      </div>
      <div className="h-64 bg-slate-800/40 rounded-xl flex items-end justify-between p-4 space-x-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="bg-slate-800 rounded-t w-full"
            style={{ height: `${20 + ((i * 17) % 70)}%` }}
          />
        ))}
      </div>
    </div>
  );
};
