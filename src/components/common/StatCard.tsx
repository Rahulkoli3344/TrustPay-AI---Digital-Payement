import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  id?: string;
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
    label?: string;
  };
  accentColor?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'blue' | 'purple';
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  id,
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accentColor = 'cyan',
  onClick
}) => {
  const colorMap = {
    cyan: {
      bg: 'from-cyan-500/10 to-blue-500/5',
      border: 'border-cyan-500/30 hover:border-cyan-400/60',
      iconBg: 'bg-cyan-500/20 text-cyan-400',
      glow: 'shadow-cyan-500/10'
    },
    emerald: {
      bg: 'from-emerald-500/10 to-teal-500/5',
      border: 'border-emerald-500/30 hover:border-emerald-400/60',
      iconBg: 'bg-emerald-500/20 text-emerald-400',
      glow: 'shadow-emerald-500/10'
    },
    amber: {
      bg: 'from-amber-500/10 to-yellow-500/5',
      border: 'border-amber-500/30 hover:border-amber-400/60',
      iconBg: 'bg-amber-500/20 text-amber-400',
      glow: 'shadow-amber-500/10'
    },
    rose: {
      bg: 'from-rose-500/10 to-red-500/5',
      border: 'border-rose-500/30 hover:border-rose-400/60',
      iconBg: 'bg-rose-500/20 text-rose-400',
      glow: 'shadow-rose-500/10'
    },
    blue: {
      bg: 'from-blue-500/10 to-indigo-500/5',
      border: 'border-blue-500/30 hover:border-blue-400/60',
      iconBg: 'bg-blue-500/20 text-blue-400',
      glow: 'shadow-blue-500/10'
    },
    purple: {
      bg: 'from-purple-500/10 to-pink-500/5',
      border: 'border-purple-500/30 hover:border-purple-400/60',
      iconBg: 'bg-purple-500/20 text-purple-400',
      glow: 'shadow-purple-500/10'
    }
  };

  const scheme = colorMap[accentColor];

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${scheme.bg} bg-slate-900/80 border ${scheme.border} p-5 shadow-lg ${scheme.glow} backdrop-blur-md transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:-translate-y-1 hover:shadow-xl' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <div className={`p-2.5 rounded-xl ${scheme.iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-3">
        <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-mono">
          {value}
        </div>
        
        <div className="mt-2 flex items-center justify-between text-xs">
          {subtitle && (
            <span className="text-slate-400 truncate max-w-[180px]">
              {subtitle}
            </span>
          )}
          {trend && (
            <div className={`flex items-center space-x-1 font-semibold ${
              trend.isPositive ? 'text-emerald-400' : 'text-rose-400'
            }`}>
              {trend.isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              <span>{trend.value}</span>
              {trend.label && <span className="text-slate-500 text-[10px]">vs {trend.label}</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
