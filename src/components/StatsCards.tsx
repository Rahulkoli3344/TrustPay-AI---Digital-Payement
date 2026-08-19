import React from 'react';
import { 
  DollarSign, 
  CreditCard, 
  AlertTriangle, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2, 
  ShieldAlert,
  Percent,
  Activity,
  ArrowUpRight,
  Shield,
  Zap
} from 'lucide-react';
import { SystemStats } from '../types';
import { formatCurrency } from '../utils/formatters';

interface StatsCardsProps {
  stats: SystemStats;
  currency: 'INR' | 'USD';
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats, currency }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-6">
      
      {/* 1. Total Volume */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800/80 shadow-lg shadow-black/20 hover:border-slate-700 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">Gross Volume</span>
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-105 transition-transform">
            <CreditCard className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-xl sm:text-2xl font-black text-white tracking-tight font-sans">
            {formatCurrency(stats.totalVolume, currency)}
          </div>
          <div className="flex items-center justify-between mt-1.5 text-xs text-slate-400">
            <span className="font-mono text-[11px]">
              {stats.totalTransactions.toLocaleString()} txs
            </span>
            <span className="inline-flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/50">
              <TrendingUp className="w-2.5 h-2.5 mr-0.5" /> +14.8%
            </span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 opacity-70" />
      </div>

      {/* 2. Transactions Today & Live Load */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800/80 shadow-lg shadow-black/20 hover:border-slate-700 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">24h Throughput</span>
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-105 transition-transform">
            <Activity className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-xl sm:text-2xl font-black text-white tracking-tight font-sans">
            {stats.transactionsToday.toLocaleString()}
          </div>
          <div className="flex items-center justify-between mt-1.5 text-xs text-slate-400">
            <span className="text-[11px]">
              Avg Score: <strong className="text-slate-200 font-mono">{stats.avgRiskScore}/100</strong>
            </span>
            <span className="inline-flex items-center text-[10px] font-bold text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/50">
              Live Feed
            </span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-teal-400 opacity-70" />
      </div>

      {/* 3. Suspicious / Flagged Queue */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-amber-950/30 via-slate-900/90 to-slate-950/90 border border-amber-500/30 shadow-lg shadow-amber-950/20 hover:border-amber-500/50 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider font-mono">Suspicious Cases</span>
          <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 group-hover:scale-105 transition-transform">
            <AlertTriangle className="w-4 h-4 animate-pulse" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-xl sm:text-2xl font-black text-amber-400 tracking-tight font-sans">
            {stats.suspiciousTransactions.toLocaleString()}
          </div>
          <div className="flex items-center justify-between mt-1.5 text-xs text-slate-400">
            <span className="text-[11px]">Requires Forensics</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-extrabold border border-amber-500/40">
              ACTION NEEDED
            </span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 opacity-90" />
      </div>

      {/* 4. Confirmed Fraud & Attack Blocked */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-rose-950/30 via-slate-900/90 to-slate-950/90 border border-rose-500/30 shadow-lg shadow-rose-950/20 hover:border-rose-500/50 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-rose-400 uppercase tracking-wider font-mono">Confirmed Fraud</span>
          <div className="p-2 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30 group-hover:scale-105 transition-transform">
            <ShieldAlert className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-xl sm:text-2xl font-black text-rose-400 tracking-tight font-sans">
            {stats.confirmedFraud.toLocaleString()}
          </div>
          <div className="flex items-center justify-between mt-1.5 text-xs text-slate-400">
            <span className="text-[11px]">False Positives: <strong className="text-slate-200 font-mono">{stats.falsePositiveRate}%</strong></span>
            <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold border border-rose-500/40">
              BLOCKED
            </span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 opacity-90" />
      </div>

      {/* 5. Loss Prevention & AI Accuracy */}
      <div className="col-span-2 md:col-span-1 p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-emerald-950/40 via-slate-900/90 to-slate-950/90 border border-emerald-500/30 shadow-lg shadow-emerald-950/20 hover:border-emerald-500/50 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider font-mono">Losses Averted</span>
          <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 group-hover:scale-105 transition-transform">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-xl sm:text-2xl font-black text-emerald-400 tracking-tight font-sans">
            {formatCurrency(stats.totalFraudPrevented, currency)}
          </div>
          <div className="flex items-center justify-between mt-1.5 text-xs text-slate-400">
            <span className="text-[11px]">Precision: <strong className="text-emerald-300 font-mono">{stats.detectionAccuracy}%</strong></span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
              PROTECTED
            </span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-90" />
      </div>

    </div>
  );
};

