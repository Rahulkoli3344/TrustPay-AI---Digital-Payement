import React from 'react';
import { TransactionStatus } from '../../types';
import { CheckCircle2, Clock, AlertTriangle, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: TransactionStatus | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const norm = (status || 'APPROVED').toUpperCase();

  const configs: Record<string, { label: string; bg: string; text: string; border: string; icon: React.ReactNode }> = {
    APPROVED: {
      label: 'Approved',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />
    },
    PENDING: {
      label: 'Pending',
      bg: 'bg-slate-500/10',
      text: 'text-slate-300',
      border: 'border-slate-500/30',
      icon: <Clock className="w-3.5 h-3.5" />
    },
    UNDER_REVIEW: {
      label: 'Under Review',
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-400',
      border: 'border-cyan-500/30',
      icon: <Clock className="w-3.5 h-3.5 animate-spin" />
    },
    FLAGGED: {
      label: 'Flagged Anomaly',
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      icon: <AlertTriangle className="w-3.5 h-3.5" />
    },
    BLOCKED: {
      label: 'Blocked',
      bg: 'bg-rose-500/15',
      text: 'text-rose-400',
      border: 'border-rose-500/40',
      icon: <ShieldAlert className="w-3.5 h-3.5" />
    },
    FAILED: {
      label: 'Failed',
      bg: 'bg-slate-700/20',
      text: 'text-slate-400',
      border: 'border-slate-600/30',
      icon: <XCircle className="w-3.5 h-3.5" />
    },
    RESOLVED_LEGITIMATE: {
      label: 'Resolved Safe',
      bg: 'bg-teal-500/10',
      text: 'text-teal-400',
      border: 'border-teal-500/30',
      icon: <ShieldCheck className="w-3.5 h-3.5" />
    },
    CONFIRMED_FRAUD: {
      label: 'Confirmed Fraud',
      bg: 'bg-red-950/80',
      text: 'text-red-300',
      border: 'border-red-600/60',
      icon: <ShieldAlert className="w-3.5 h-3.5" />
    }
  };

  const config = configs[norm] || configs.APPROVED;

  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center space-x-1.5 font-semibold rounded-lg border backdrop-blur-sm ${config.bg} ${config.text} ${config.border} ${sizeClass}`}
    >
      {config.icon}
      <span>{config.label}</span>
    </span>
  );
};
