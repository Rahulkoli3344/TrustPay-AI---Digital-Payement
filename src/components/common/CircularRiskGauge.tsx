import React from 'react';
import { RiskLevel } from '../../types';

interface CircularRiskGaugeProps {
  score: number;
  level?: RiskLevel | string;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export const CircularRiskGauge: React.FC<CircularRiskGaugeProps> = ({
  score,
  level,
  size = 140,
  strokeWidth = 10,
  showLabel = true
}) => {
  const safeScore = Math.max(0, Math.min(100, score || 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return { stroke: '#f43f5e', glow: 'rgba(244, 63, 94, 0.4)', text: 'text-rose-400', label: 'CRITICAL RISK' };
    if (s >= 60) return { stroke: '#f97316', glow: 'rgba(249, 115, 22, 0.4)', text: 'text-orange-400', label: 'HIGH RISK' };
    if (s >= 30) return { stroke: '#f59e0b', glow: 'rgba(245, 158, 11, 0.4)', text: 'text-amber-400', label: 'MEDIUM RISK' };
    return { stroke: '#10b981', glow: 'rgba(16, 185, 129, 0.4)', text: 'text-emerald-400', label: 'LOW RISK' };
  };

  const colorInfo = getColor(safeScore);
  const displayLevel = level || colorInfo.label;

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(30, 41, 59, 0.8)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active Meter */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colorInfo.stroke}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 0.8s ease-in-out',
              filter: `drop-shadow(0 0 6px ${colorInfo.glow})`
            }}
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight">
            {safeScore}
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            / 100
          </span>
        </div>
      </div>

      {showLabel && (
        <div className="mt-2 text-center">
          <span className={`text-xs font-black uppercase tracking-wider font-mono ${colorInfo.text}`}>
            {displayLevel}
          </span>
        </div>
      )}
    </div>
  );
};
