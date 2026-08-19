import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Globe, 
  Smartphone, 
  ShieldCheck, 
  DollarSign, 
  Layers, 
  RefreshCw, 
  Download,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area, 
  RadarChart, 
  Radar, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis 
} from 'recharts';
import { StatCard } from '../components/common/StatCard';
import { SkeletonChart } from '../components/common/SkeletonLoader';
import { analyticsApi } from '../services/api';
import { AnalyticsData } from '../types';

export const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      const res = await analyticsApi.getFullAnalytics(timeRange);
      if (res.data) setAnalytics(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  // Fallback visual datasets
  const geoCityData = analytics?.geoDistribution || [
    { city: 'Mumbai', count: 4200, fraudRate: 3.2, amount: 8400000 },
    { city: 'Delhi NCR', count: 3800, fraudRate: 2.8, amount: 7100000 },
    { city: 'Bengaluru', count: 3100, fraudRate: 1.4, amount: 5900000 },
    { city: 'Hyderabad', count: 1900, fraudRate: 2.1, amount: 3200000 },
    { city: 'Pune', count: 1450, fraudRate: 1.1, amount: 2100000 },
    { city: 'Kolkata', count: 980, fraudRate: 3.9, amount: 1600000 }
  ];

  const paymentRailData = analytics?.paymentMethodStats || [
    { method: 'UPI Instant', total: 6400, flagged: 180, percentage: 51, color: '#06b6d4' },
    { method: 'Credit Card', total: 3200, flagged: 120, percentage: 26, color: '#3b82f6' },
    { method: 'Net Banking', total: 1800, flagged: 35, percentage: 14, color: '#10b981' },
    { method: 'Debit Card', total: 850, flagged: 12, percentage: 7, color: '#f59e0b' },
    { method: 'Intl Wire', total: 232, flagged: 48, percentage: 2, color: '#f43f5e' }
  ];

  const anomalyRadarData = [
    { vector: 'Velocity Surge', score: 88, threshold: 40 },
    { vector: 'New Device', score: 75, threshold: 30 },
    { vector: 'Proxy / VPN', score: 92, threshold: 25 },
    { vector: 'Amount Spike', score: 84, threshold: 50 },
    { vector: 'Off-Hours', score: 62, threshold: 35 },
    { vector: 'Mismatched Geolocation', score: 95, threshold: 45 }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Fraud Risk Intelligence & Analytics
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Deep forensic trends, geographical anomaly distributions, and prevention efficacy metrics.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Time range selector */}
          <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {(['7d', '30d', '90d'] as const).map(p => (
              <button
                key={p}
                onClick={() => setTimeRange(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition ${
                  timeRange === p
                    ? 'bg-cyan-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {p.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={fetchAnalytics}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* 4 High-Level KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Fraud Prevented"
          value="₹3.2M"
          subtitle="Direct capital saved"
          icon={ShieldCheck}
          accentColor="emerald"
          trend={{ value: '+24.5%', isPositive: true }}
        />
        <StatCard
          title="Detection Precision"
          value="99.4%"
          subtitle="True positive accuracy"
          icon={Zap}
          accentColor="cyan"
          trend={{ value: '+0.6%', isPositive: true }}
        />
        <StatCard
          title="False Positive Rate"
          value="1.8%"
          subtitle="Minimal customer friction"
          icon={TrendingUp}
          accentColor="purple"
          trend={{ value: '-0.4%', isPositive: true }}
        />
        <StatCard
          title="Avg Decision Latency"
          value="38ms"
          subtitle="Sub-second inline scoring"
          icon={BarChart3}
          accentColor="blue"
          trend={{ value: '-6ms', isPositive: true }}
        />
      </div>

      {/* Grid 1: Geographic Heatmap + Payment Rails */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* City Geo Distribution (Col 7) */}
        <div className="lg:col-span-7 rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Geographic Anomaly Volume by Metro
              </h3>
              <p className="text-xs text-slate-400">
                Transaction volume vs localized fraud attack rates across key cities.
              </p>
            </div>
            <Globe className="w-5 h-5 text-cyan-400" />
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={geoCityData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="city" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" name="Total Transactions" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Rails Breakdown (Col 5) */}
        <div className="lg:col-span-5 rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-bold text-white tracking-tight">
                Payment Rails Threat Share
              </h3>
              <Smartphone className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-xs text-slate-400">
              Distribution of incoming payment streams and respective flag ratios.
            </p>
          </div>

          <div className="h-56 relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentRailData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="percentage"
                >
                  {paymentRailData.map((entry, index) => (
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
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-black font-mono text-white">51%</span>
              <span className="text-[10px] text-cyan-400 uppercase font-mono font-bold">UPI Share</span>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            {paymentRailData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-300 font-bold">{item.method}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-slate-500">{item.total.toLocaleString()} txs</span>
                  <span className="text-white font-bold">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Grid 2: Anomaly Attack Vector Radar + Threat Prevention ROI */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Radar Chart (Col 6) */}
        <div className="lg:col-span-6 rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Active Anomaly Attack Vectors
              </h3>
              <p className="text-xs text-slate-400">
                Threat intensity comparison against normal baseline tolerances.
              </p>
            </div>
            <Zap className="w-5 h-5 text-amber-400" />
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={anomalyRadarData}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="vector" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis stroke="#475569" angle={30} domain={[0, 100]} />
                <Radar name="Active Attack Index" dataKey="score" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.4} />
                <Radar name="Normal Tolerance" dataKey="threshold" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.15} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Prevention ROI Summary Card (Col 6) */}
        <div className="lg:col-span-6 rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Enterprise Defense ROI & Cost Savings
            </h3>
            <p className="text-xs text-slate-400">
              Quantifiable capital preservation achieved by TrustPay AI engine.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Chargeback Penalties Averted</span>
              <div className="text-2xl font-black text-emerald-400 font-mono mt-1">₹1.42M</div>
              <p className="text-[10px] text-slate-400 mt-1">Direct Visa/Mastercard fines saved</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Analyst Hours Saved</span>
              <div className="text-2xl font-black text-cyan-400 font-mono mt-1">340 hrs</div>
              <p className="text-[10px] text-slate-400 mt-1">Automated by Gemini 3.7 Flash</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Account Takeovers Blocked</span>
              <div className="text-2xl font-black text-white font-mono mt-1">128</div>
              <p className="text-[10px] text-slate-400 mt-1">SIM-swap & credential stuffing</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">ROI Multiplier</span>
              <div className="text-2xl font-black text-amber-400 font-mono mt-1">18.4x</div>
              <p className="text-[10px] text-slate-400 mt-1">Net platform cost vs protected revenue</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-800/40 text-xs text-cyan-300 font-mono">
            Autonomous threat engine is operating at peak SLA efficiency (99.98% uptime).
          </div>
        </div>

      </div>

    </div>
  );
};
