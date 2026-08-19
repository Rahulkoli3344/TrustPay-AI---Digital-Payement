import React from 'react';
import { RiskLevel } from '../../types';

interface RiskBadgeProps {
  level: RiskLevel | string;
  score?: number;
  showScore?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  level,
  score,
  showScore = false,
  size = 'md'
}) => {
  const normLevel = (level || 'LOW').toUpperCase();

  const configs: Record<string, { bg: string; text: string; border: string; dot: string }> = {
    LOW: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      dot: 'bg-emerald-400 shadow-[0_0_8px_#10b981]'
    },
    MEDIUM: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      dot: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
    },
    HIGH: {
      bg: 'bg-orange-500/10',
      text: 'text-orange-400',
      border: 'border-orange-500/30',
      dot: 'bg-orange-400 shadow-[0_0_8px_#f97316]'
    },
    CRITICAL: {
      bg: 'bg-rose-500/15',
      text: 'text-rose-400',
      border: 'border-rose-500/40',
      dot: 'bg-rose-500 shadow-[0_0_10px_#f43f5e] animate-pulse'
    }
  };

  const config = configs[normLevel] || configs.LOW;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] space-x-1.5',
    md: 'px-2.5 py-1 text-xs space-x-2',
    lg: 'px-3.5 py-1.5 text-sm space-x-2.5'
  };

  return (
    <span
      className={`inline-flex items-center font-bold font-mono tracking-wider rounded-lg border uppercase backdrop-blur-sm ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      <span>{normLevel}</span>
      {showScore && score !== undefined && (
        <span className="font-extrabold text-white/90">({score})</span>
      )}
    </span>
  );
};
