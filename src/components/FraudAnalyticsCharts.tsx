import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Transaction } from '../types';
import { ShieldAlert, BarChart3, PieChart as PieIcon, Flame, Radio, Zap, AlertOctagon, CheckCircle2 } from 'lucide-react';

interface FraudAnalyticsChartsProps {
  transactions: Transaction[];
}

const HOURLY_DATA = [
  { time: '00:00', totalVolume: 420, fraudSpikes: 12, blockedVolume: 4 },
  { time: '02:00', totalVolume: 210, fraudSpikes: 28, blockedVolume: 18 },
  { time: '04:00', totalVolume: 180, fraudSpikes: 15, blockedVolume: 11 },
  { time: '06:00', totalVolume: 350, fraudSpikes: 6, blockedVolume: 2 },
  { time: '08:00', totalVolume: 920, fraudSpikes: 14, blockedVolume: 5 },
  { time: '10:00', totalVolume: 1840, fraudSpikes: 32, blockedVolume: 12 },
  { time: '12:00', totalVolume: 2450, fraudSpikes: 45, blockedVolume: 19 },
  { time: '14:00', totalVolume: 2100, fraudSpikes: 38, blockedVolume: 15 },
  { time: '16:00', totalVolume: 1950, fraudSpikes: 29, blockedVolume: 9 },
  { time: '18:00', totalVolume: 2600, fraudSpikes: 54, blockedVolume: 22 },
  { time: '20:00', totalVolume: 2890, fraudSpikes: 68, blockedVolume: 31 },
  { time: '22:00', totalVolume: 1420, fraudSpikes: 41, blockedVolume: 17 }
];

const ATTACK_VECTORS = [
  { category: 'Unusual Amount (+400%)', count: 142, percentage: 38, color: 'bg-rose-500', barColor: '#ef4444' },
  { category: 'New Device / Headless', count: 118, percentage: 31, color: 'bg-amber-500', barColor: '#f59e0b' },
  { category: 'Impossible Geo Velocity', count: 86, percentage: 23, color: 'bg-cyan-500', barColor: '#06b6d4' },
  { category: 'High-Velocity Burst (10m)', count: 74, percentage: 19, color: 'bg-indigo-500', barColor: '#6366f1' },
  { category: 'Prior 2FA/PIN Failures', count: 53, percentage: 14, color: 'bg-purple-500', barColor: '#a855f7' }
];

export const FraudAnalyticsCharts: React.FC<FraudAnalyticsChartsProps> = ({ transactions }) => {
  // Count real-time risk tiers from current dataset
  const riskCounts = transactions.reduce((acc, t) => {
    acc[t.riskLevel] = (acc[t.riskLevel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = [
    { name: 'Critical (85-100)', value: riskCounts['CRITICAL'] || 2, color: '#f43f5e' },
    { name: 'High (65-84)', value: riskCounts['HIGH'] || 4, color: '#f59e0b' },
    { name: 'Medium (35-64)', value: riskCounts['MEDIUM'] || 3, color: '#3b82f6' },
    { name: 'Low (0-34)', value: riskCounts['LOW'] || 8, color: '#10b981' }
  ];

  return (
    <div className="space-y-4 mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* 1. Real-Time Transaction Volume & Fraud Anomaly Spikes */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-black text-white uppercase tracking-wider font-sans">
                  Real-Time Threat Telemetry & Volume Stream
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Aggregate payment throughput vs intercepted anomalous fraud attacks (24h continuous monitoring)
              </p>
            </div>
            <div className="flex items-center space-x-3 text-xs bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="flex items-center space-x-1.5 text-slate-300 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400/50" />
                <span>Legitimate Traffic</span>
              </span>
              <span className="flex items-center space-x-1.5 text-rose-400 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                <span>Threat Payload</span>
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HOURLY_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="volumeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="fraudGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.85} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.15} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0b0f19', 
                    borderColor: '#334155', 
                    borderRadius: '0.75rem', 
                    color: '#fff',
                    fontSize: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="totalVolume" 
                  name="Transactions" 
                  stroke="#06b6d4" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#volumeGrad)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="fraudSpikes" 
                  name="Flagged Threats" 
                  stroke="#f43f5e" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#fraudGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Real-Time Risk Level Distribution */}
        <div className="p-5 rounded-2xl bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <PieIcon className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-black text-white uppercase tracking-wider font-sans">
                Active Risk Distribution
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-2">
              Autonomous risk-tier classification breakdown
            </p>

            <div className="h-44 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={46}
                    outerRadius={68}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0b0f19" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0b0f19', 
                      borderColor: '#334155', 
                      borderRadius: '0.5rem', 
                      color: '#fff',
                      fontSize: '11px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs text-slate-400 font-mono">Queue</span>
                <span className="text-lg font-black text-white font-mono">{transactions.length}</span>
              </div>
            </div>
          </div>

          {/* Legend pills */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
            {pieData.map((tier) => (
              <div key={tier.name} className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-slate-950/90 border border-slate-800">
                <div className="flex items-center space-x-1.5 truncate">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: tier.color }} />
                  <span className="text-slate-300 text-[11px] font-medium truncate">{tier.name.split(' ')[0]}</span>
                </div>
                <span className="font-mono font-bold text-white text-[11px] ml-1">{tier.value}</span>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* 3. Top Intercepted Attack Vectors Breakdown */}
      <div className="p-5 rounded-2xl bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center space-x-2">
            <Flame className="w-4 h-4 text-rose-400" />
            <h4 className="text-xs font-black text-white uppercase tracking-wider font-sans">
              Top Intercepted Fraud Threat Vectors & Anomaly Patterns
            </h4>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            Evaluated by Heuristic Rules + Gemini 3.7 Flash
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ATTACK_VECTORS.map((vec, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/90 text-xs space-y-2.5 hover:border-slate-700 transition">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-200 text-[11px] truncate">{vec.category}</span>
                <span className="font-mono text-rose-400 font-bold text-[11px]">{vec.count} hits</span>
              </div>
              <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${vec.color} rounded-full`}
                  style={{ width: `${vec.percentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>Threat share</span>
                <span className="text-slate-200 font-bold">{vec.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


