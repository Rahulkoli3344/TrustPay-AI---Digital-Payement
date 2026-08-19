import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldAlert, 
  Activity, 
  TrendingUp, 
  ShieldCheck, 
  DollarSign, 
  AlertOctagon, 
  FolderSearch, 
  Radio, 
  Zap, 
  Layers, 
  BarChart3, 
  RefreshCw, 
  ChevronRight, 
  Search, 
  SlidersHorizontal, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';
import { StatCard } from '../components/common/StatCard';
import { RiskBadge } from '../components/common/RiskBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { SkeletonCard, SkeletonTable, SkeletonChart } from '../components/common/SkeletonLoader';
import { ErrorState } from '../components/common/ErrorState';
import { CyberCommandCenter } from '../components/CyberCommandCenter';
import { Transaction, SystemStats, AnalyticsData } from '../types';
import { transactionsApi, analyticsApi } from '../services/api';

export const AnalystDashboard: React.FC = () => {
  const [viewMode, setViewMode] = useState<'standard' | 'cyber_soc'>('standard');
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [txRes, statsRes, analyticsRes] = await Promise.all([
        transactionsApi.getAll({ limit: 15 }),
        analyticsApi.getDashboardStats(),
        analyticsApi.getFullAnalytics(timeRange)
      ]);

      if (txRes.data) setTransactions(txRes.data);
      if (statsRes.data) setStats(statsRes.data);
      if (analyticsRes.data) setAnalytics(analyticsRes.data);
    } catch (err: any) {
      console.error('Error fetching analyst dashboard data:', err);
      setError(err.message || 'Failed to load live threat telemetry.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const highRiskTxs = transactions.filter(t => t.riskLevel === 'HIGH' || t.riskLevel === 'CRITICAL' || t.riskScore >= 60);

  // Default fallback stats if backend is initializing
  const displayStats: SystemStats = stats || {
    totalVolume: 24800000,
    totalTransactions: 12482,
    transactionsToday: 12482,
    suspiciousTransactions: 347,
    confirmedFraud: 82,
    totalFraudPrevented: 3200000,
    avgRiskScore: 42,
    falsePositiveRate: 1.8,
    detectionAccuracy: 99.4,
    blockedAttemptsToday: 48,
    activeAlertsCount: 28,
    openInvestigationsCount: 16
  };

  // Mock trend data for charts if API data is loading
  const trendData = analytics?.fraudTrend || [
    { date: 'Aug 01', totalTransactions: 420, suspiciousCount: 12, fraudCount: 3, amountPrevented: 95000 },
    { date: 'Aug 05', totalTransactions: 580, suspiciousCount: 18, fraudCount: 4, amountPrevented: 140000 },
    { date: 'Aug 10', totalTransactions: 720, suspiciousCount: 31, fraudCount: 8, amountPrevented: 310000 },
    { date: 'Aug 15', totalTransactions: 690, suspiciousCount: 24, fraudCount: 5, amountPrevented: 220000 },
    { date: 'Aug 20', totalTransactions: 840, suspiciousCount: 42, fraudCount: 12, amountPrevented: 480000 },
    { date: 'Aug 25', totalTransactions: 920, suspiciousCount: 38, fraudCount: 9, amountPrevented: 390000 },
    { date: 'Aug 30', totalTransactions: 1100, suspiciousCount: 51, fraudCount: 14, amountPrevented: 580000 }
  ];

  const riskPieData = analytics?.riskDistribution || [
    { name: 'LOW', count: 8520, percentage: 68, color: '#10b981' },
    { name: 'MEDIUM', count: 2410, percentage: 19, color: '#f59e0b' },
    { name: 'HIGH', count: 1120, percentage: 9, color: '#f97316' },
    { name: 'CRITICAL', count: 432, percentage: 4, color: '#f43f5e' }
  ];

  const volumeBarData = [
    { day: 'Mon', volume: 1840, flagged: 32 },
    { day: 'Tue', volume: 2150, flagged: 45 },
    { day: 'Wed', volume: 1980, flagged: 38 },
    { day: 'Thu', volume: 2410, flagged: 61 },
    { day: 'Fri', volume: 2890, flagged: 78 },
    { day: 'Sat', volume: 2200, flagged: 52 },
    { day: 'Sun', volume: 1650, flagged: 29 }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-800/50">
              LIVE TELEMETRY
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Gateway: <span className="text-emerald-400 font-bold">ONLINE (0.04s)</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Fraud Intelligence Center
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time visibility into payment activity and emerging fraud threats.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center space-x-2">
          <div className="bg-slate-900/90 p-1 rounded-xl border border-slate-800 flex items-center space-x-1">
            <button
              onClick={() => setViewMode('standard')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                viewMode === 'standard'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Executive View</span>
            </button>

            <button
              onClick={() => setViewMode('cyber_soc')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                viewMode === 'cyber_soc'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Radio className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
              <span>Cyber Threat Radar</span>
            </button>
          </div>

          <button
            onClick={fetchData}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
            title="Refresh Telemetry"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {error && <ErrorState message={error} onRetry={fetchData} />}

      {/* RENDER VIEW 1: CYBER SOC RADAR VIEW */}
      {viewMode === 'cyber_soc' ? (
        <CyberCommandCenter
          transactions={transactions}
          stats={displayStats}
          currency="INR"
          onSelectTransaction={(tx) => navigate(`/transactions/${tx.id}`)}
          onOpenSimulation={() => {}}
          onOpenKnowledge={() => navigate('/ai-investigator')}
        />
      ) : (
        /* RENDER VIEW 2: STANDARD EXECUTIVE FRAUD INTELLIGENCE VIEW */
        <div className="space-y-6">
          
          {/* Top 8 KPI CARDS requested by prompt */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* 1. Total Transaction Volume */}
            <StatCard
              title="Total Transaction Volume"
              value={`₹${(displayStats.totalVolume / 1000000).toFixed(1)}M`}
              subtitle="All monitored gateway channels"
              icon={DollarSign}
              accentColor="cyan"
              trend={{ value: '+14.2%', isPositive: true, label: 'last week' }}
            />

            {/* 2. Transactions Today */}
            <StatCard
              title="Transactions Today"
              value={displayStats.transactionsToday.toLocaleString()}
              subtitle="142 tx/min peak velocity"
              icon={Activity}
              accentColor="blue"
              trend={{ value: '+8.4%', isPositive: true }}
            />

            {/* 3. Suspicious Transactions */}
            <StatCard
              title="Suspicious Transactions"
              value={displayStats.suspiciousTransactions.toLocaleString()}
              subtitle="Flagged by heuristic rules"
              icon={AlertOctagon}
              accentColor="amber"
              trend={{ value: '+3.1%', isPositive: false, label: 'yesterday' }}
            />

            {/* 4. Confirmed Fraud */}
            <StatCard
              title="Confirmed Fraud"
              value={displayStats.confirmedFraud.toLocaleString()}
              subtitle="Resolved by fraud analysts"
              icon={ShieldAlert}
              accentColor="rose"
              trend={{ value: '-12.5%', isPositive: true }}
            />

            {/* 5. Fraud Prevented */}
            <StatCard
              title="Fraud Prevented"
              value={`₹${(displayStats.totalFraudPrevented / 1000000).toFixed(1)}M`}
              subtitle="Zero-day & automated blocks"
              icon={ShieldCheck}
              accentColor="emerald"
              trend={{ value: '+22.0%', isPositive: true }}
            />

            {/* 6. Average Risk Score */}
            <StatCard
              title="Average Risk Score"
              value={`${displayStats.avgRiskScore}/100`}
              subtitle="Baseline heuristic threshold"
              icon={Zap}
              accentColor="purple"
              trend={{ value: '-4.2 pts', isPositive: true }}
            />

            {/* 7. Active Alerts */}
            <StatCard
              title="Active Alerts"
              value={displayStats.activeAlertsCount || 28}
              subtitle="Requiring immediate triage"
              icon={AlertOctagon}
              accentColor="amber"
              onClick={() => navigate('/alerts')}
            />

            {/* 8. Open Investigations */}
            <StatCard
              title="Open Investigations"
              value={displayStats.openInvestigationsCount || 16}
              subtitle="In-depth forensic review"
              icon={FolderSearch}
              accentColor="cyan"
              onClick={() => navigate('/investigations')}
            />

          </div>

          {/* Charts Row: Fraud Detection Trend + Risk Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Interactive Fraud Detection Trend Chart (Col 8) */}
            <div className="lg:col-span-8 rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    Fraud Detection Trend
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comparing total transaction volume vs suspicious activity & confirmed fraud.
                  </p>
                </div>

                {/* 7d / 30d / 90d Filter */}
                <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
                  {(['7d', '30d', '90d'] as const).map(period => (
                    <button
                      key={period}
                      onClick={() => setTimeRange(period)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition font-mono uppercase ${
                        timeRange === period
                          ? 'bg-cyan-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {period === '7d' ? '7 Days' : period === '30d' ? '30 Days' : '90 Days'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Area Chart */}
              <div className="h-72 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <defs>
                      <linearGradient id="txVol" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="suspicious" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="fraud" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.6}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '12px',
                        fontSize: '12px',
                        boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)'
                      }}
                    />
                    <Area type="monotone" dataKey="totalTransactions" name="Total Txs" stroke="#06b6d4" fillOpacity={1} fill="url(#txVol)" strokeWidth={2} />
                    <Area type="monotone" dataKey="suspiciousCount" name="Suspicious" stroke="#f59e0b" fillOpacity={1} fill="url(#suspicious)" strokeWidth={2} />
                    <Area type="monotone" dataKey="fraudCount" name="Confirmed Fraud" stroke="#f43f5e" fillOpacity={1} fill="url(#fraud)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center justify-center space-x-6 pt-2 text-xs font-mono text-slate-300">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-cyan-400" />
                  <span>Total Volume</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span>Suspicious Activity</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span>Confirmed Fraud</span>
                </div>
              </div>
            </div>

            {/* Risk Distribution Donut Chart (Col 4) */}
            <div className="lg:col-span-4 rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Risk Level Distribution
                </h3>
                <p className="text-xs text-slate-400">
                  Transactions segmented by computed risk score tier.
                </p>
              </div>

              <div className="h-56 relative my-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskPieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="percentage"
                    >
                      {riskPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '12px',
                        fontSize: '12px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Center metric */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-black font-mono text-white">99.4%</span>
                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold">Safe Stream</span>
                </div>
              </div>

              {/* Breakdown Rows */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                {riskPieData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="font-bold text-slate-300 font-mono">{item.name}</span>
                    </div>
                    <div className="flex items-center space-x-3 font-mono">
                      <span className="text-slate-400">{item.count.toLocaleString()}</span>
                      <span className="font-bold text-white w-8 text-right">{item.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* High-Risk Transactions Table */}
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    High-Risk Transactions Queue
                  </h3>
                  <p className="text-xs text-slate-400">
                    Live payments flagged for impossible travel, high velocity, or unrecognized devices.
                  </p>
                </div>
              </div>

              <Link
                to="/transactions"
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center space-x-1 self-start sm:self-auto"
              >
                <span>View All Transactions</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Table Container */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-3">Transaction ID</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Location</th>
                    <th className="py-3 px-3">Device</th>
                    <th className="py-3 px-3 text-center">Risk Score</th>
                    <th className="py-3 px-3">Risk Level</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {highRiskTxs.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-slate-400">
                        No critical high-risk transactions detected right now.
                      </td>
                    </tr>
                  ) : (
                    highRiskTxs.slice(0, 6).map((tx) => (
                      <tr 
                        key={tx.id}
                        className="hover:bg-slate-800/40 transition cursor-pointer group"
                        onClick={() => navigate(`/transactions/${tx.id}`)}
                      >
                        <td className="py-3.5 px-3 font-mono font-bold text-cyan-400">
                          {tx.id}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-bold text-white">{tx.customerName}</div>
                          <div className="text-[10px] text-slate-400">{tx.customerEmail}</div>
                        </td>
                        <td className="py-3.5 px-3 font-mono font-bold text-white">
                          ₹{tx.amount.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-3 text-slate-300">
                          {tx.location.city}, {tx.location.country}
                          {tx.location.isNewLocation && (
                            <span className="ml-1 text-[9px] px-1 py-0.2 rounded bg-amber-950 text-amber-400 border border-amber-800/40">
                              NEW
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-slate-400 font-mono text-[11px]">
                          {tx.device.deviceName || tx.device.os}
                        </td>
                        <td className="py-3.5 px-3 text-center font-mono font-black">
                          <span className={`text-sm ${
                            tx.riskScore >= 80 ? 'text-rose-400' :
                            tx.riskScore >= 60 ? 'text-orange-400' : 'text-amber-400'
                          }`}>
                            {tx.riskScore}
                          </span>
                          <span className="text-[10px] text-slate-500">/100</span>
                        </td>
                        <td className="py-3.5 px-3">
                          <RiskBadge level={tx.riskLevel} size="sm" />
                        </td>
                        <td className="py-3.5 px-3">
                          <StatusBadge status={tx.status} size="sm" />
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/transactions/${tx.id}`);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 font-bold text-xs border border-cyan-500/30 transition flex items-center space-x-1 ml-auto"
                          >
                            <span>Review</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
