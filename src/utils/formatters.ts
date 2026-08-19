import { RiskLevel, TransactionStatus } from '../types';

export function formatCurrency(amount: number, currency: string = 'INR'): string {
  if (currency === 'USD') {
    return `$${(amount / 85).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatExactCurrency(amount: number, currency: string = 'INR'): string {
  if (currency === 'USD') {
    return `$${(amount / 85).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getRiskColor(level: RiskLevel): {
  bg: string;
  text: string;
  border: string;
  badge: string;
  bar: string;
} {
  switch (level) {
    case 'CRITICAL':
      return {
        bg: 'bg-rose-500/10',
        text: 'text-rose-600 dark:text-rose-400',
        border: 'border-rose-500/30',
        badge: 'bg-rose-600 text-white',
        bar: 'bg-rose-500'
      };
    case 'HIGH':
      return {
        bg: 'bg-amber-500/10',
        text: 'text-amber-600 dark:text-amber-400',
        border: 'border-amber-500/30',
        badge: 'bg-amber-500 text-slate-950 font-semibold',
        bar: 'bg-amber-500'
      };
    case 'MEDIUM':
      return {
        bg: 'bg-blue-500/10',
        text: 'text-blue-600 dark:text-blue-400',
        border: 'border-blue-500/30',
        badge: 'bg-blue-500 text-white',
        bar: 'bg-blue-500'
      };
    case 'LOW':
    default:
      return {
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-600 dark:text-emerald-400',
        border: 'border-emerald-500/30',
        badge: 'bg-emerald-500 text-white',
        bar: 'bg-emerald-500'
      };
  }
}

export function getStatusBadge(status: TransactionStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case 'APPROVED':
      return { label: 'Approved', className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800' };
    case 'UNDER_REVIEW':
      return { label: 'Under Review', className: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-800' };
    case 'FLAGGED':
      return { label: 'Flagged Suspicious', className: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-300 dark:border-rose-800 font-semibold animate-pulse' };
    case 'BLOCKED':
      return { label: 'Auto Blocked', className: 'bg-red-200 text-red-900 dark:bg-red-950 dark:text-red-200 border-red-400 dark:border-red-700 font-bold' };
    case 'RESOLVED_LEGITIMATE':
      return { label: 'Resolved (Legitimate)', className: 'bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 border-teal-300 dark:border-teal-800' };
    case 'CONFIRMED_FRAUD':
      return { label: 'Confirmed Fraud', className: 'bg-purple-100 text-purple-900 dark:bg-purple-950/80 dark:text-purple-200 border-purple-300 dark:border-purple-800 font-bold' };
    default:
      return { label: status, className: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200' };
  }
}

export function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}
