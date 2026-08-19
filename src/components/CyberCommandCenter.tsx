import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Activity, 
  Bot, 
  Sparkles, 
  Zap, 
  MapPin, 
  Maximize2, 
  Minimize2, 
  X, 
  Minus, 
  Square, 
  Radio, 
  Cpu, 
  AlertTriangle, 
  Clock, 
  ArrowUpRight, 
  TrendingUp, 
  Wifi, 
  Eye, 
  Sliders, 
  CheckCircle2, 
  AlertOctagon, 
  Lock,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Transaction, RiskLevel, SystemStats } from '../types';
import { formatExactCurrency } from '../utils/formatters';

interface CyberCommandCenterProps {
  transactions: Transaction[];
  stats: SystemStats;
  currency: 'INR' | 'USD';
  onSelectTransaction: (tx: Transaction) => void;
  onOpenSimulation: () => void;
  onOpenKnowledge: () => void;
}

// Global Threat Node Coordinates (normalized % on world map)
interface ThreatNode {
  id: string;
  city: string;
  country: string;
  x: number; // 0 - 100%
  y: number; // 0 - 100%
  riskScore: number;
  level: RiskLevel;
  type: string;
  ip: string;
  amount: number;
  customerName: string;
  matchedTxId?: string;
}

export const CyberCommandCenter: React.FC<CyberCommandCenterProps> = ({
  transactions,
  stats,
  currency,
  onSelectTransaction,
  onOpenSimulation,
  onOpenKnowledge
}) => {
  const [selectedNode, setSelectedNode] = useState<ThreatNode | null>(null);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CRITICAL' | 'VELOCITY' | 'VPN'>('ALL');
  const [tickerTime, setTickerTime] = useState<string>('20.9006');
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // Update ticker timestamp dynamically
  useEffect(() => {
    const timer = setInterval(() => {
      const ms = (Math.random() * 10 + 20).toFixed(4);
      setTickerTime(ms);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Map world threat coordinates matched to live transactions or presets
  const threatNodes: ThreatNode[] = [
    { id: 'tn-1', city: 'New York', country: 'USA', x: 26, y: 34, riskScore: 94, level: 'CRITICAL', type: 'Impossible Travel / ATO', ip: '198.51.100.74', amount: 84000, customerName: 'Arjun Mehta' },
    { id: 'tn-2', city: 'London', country: 'UK', x: 47, y: 26, riskScore: 88, level: 'CRITICAL', type: 'VPN / TOR Exit Node', ip: '185.220.101.5', amount: 125000, customerName: 'Vikramaditya Roy' },
    { id: 'tn-3', city: 'Lagos', country: 'Nigeria', x: 49, y: 56, riskScore: 92, level: 'CRITICAL', type: 'Botnet Credential Stuffing', ip: '102.89.43.12', amount: 96000, customerName: 'Sneha Patel' },
    { id: 'tn-4', city: 'Mumbai', country: 'India', x: 67, y: 48, riskScore: 78, level: 'HIGH', type: 'Velocity Burst Surge', ip: '103.21.124.9', amount: 48000, customerName: 'Rohan Sharma' },
    { id: 'tn-5', city: 'Bucharest', country: 'Romania', x: 55, y: 31, riskScore: 89, level: 'CRITICAL', type: 'Synthetic ID Farm', ip: '92.118.39.44', amount: 160000, customerName: 'Devansh Kulkarni' },
    { id: 'tn-6', city: 'Shenzhen', country: 'China', x: 79, y: 46, riskScore: 65, level: 'MEDIUM', type: 'Rapid Device Switch', ip: '221.192.199.3', amount: 32000, customerName: 'Pooja Iyer' },
    { id: 'tn-7', city: 'São Paulo', country: 'Brazil', x: 33, y: 72, riskScore: 82, level: 'HIGH', type: 'Rooted Hardware Signature', ip: '177.18.23.90', amount: 71000, customerName: 'Amit Trivedi' },
    { id: 'tn-8', city: 'Sydney', country: 'Australia', x: 88, y: 78, riskScore: 28, level: 'LOW', type: 'Verified Trusted Device', ip: '139.130.4.5', amount: 15000, customerName: 'Ananya Verma' },
    { id: 'tn-9', city: 'San Francisco', country: 'USA', x: 17, y: 36, riskScore: 18, level: 'LOW', type: 'Biometric Authenticated', ip: '104.244.42.1', amount: 9200, customerName: 'Rahul Kapoor' },
    { id: 'tn-10', city: 'Dubai', country: 'UAE', x: 60, y: 42, riskScore: 72, level: 'HIGH', type: 'Proxy High Deviation', ip: '94.200.12.8', amount: 54000, customerName: 'Farhan Zaidi' }
  ];

  // Dynamic Attack Vector Connecting Arcs (from origin to target)
  const attackArcs = [
    { from: { x: 49, y: 56 }, to: { x: 26, y: 34 }, color: '#f43f5e', label: 'Lagos → New York (Velocity 980 km/h)' },
    { from: { x: 55, y: 31 }, to: { x: 67, y: 48 }, color: '#f59e0b', label: 'Bucharest → Mumbai (Credential Stuffing)' },
    { from: { x: 47, y: 26 }, to: { x: 79, y: 46 }, color: '#06b6d4', label: 'London → Shenzhen (Proxy Relay)' }
  ];

  // Telemetry circular gauges metrics data for Left Panel
  const telemetryGauges = [
    {
      id: 'gauge-1',
      name: 'Normal Transaction Flow',
      subtext: 'Legitimate behavioral baseline',
      pct: 98,
      value: `${(stats.totalTransactions - stats.suspiciousTransactions).toLocaleString()} Txs`,
      color: '#10b981', // emerald
      ringColor: 'stroke-emerald-500',
      textColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10'
    },
    {
      id: 'gauge-2',
      name: 'Critical Risk Intercepts',
      subtext: 'Score ≥ 85 / Instant blocked',
      pct: 42,
      value: `${stats.confirmedFraud} Intercepts`,
      color: '#f43f5e', // rose / red
      ringColor: 'stroke-rose-500',
      textColor: 'text-rose-400',
      bgColor: 'bg-rose-500/10'
    },
    {
      id: 'gauge-3',
      name: 'Velocity Surge Anomalies',
      subtext: '> 5 txs in 10-minute window',
      pct: 23,
      value: '23 Anomalies',
      color: '#f97316', // orange / amber
      ringColor: 'stroke-orange-500',
      textColor: 'text-orange-400',
      bgColor: 'bg-orange-500/10'
    },
    {
      id: 'gauge-4',
      name: 'Account Takeover (ATO)',
      subtext: 'Untrusted hardware signature',
      pct: 17,
      value: '17 Flags',
      color: '#06b6d4', // cyan / teal
      ringColor: 'stroke-cyan-500',
      textColor: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10'
    },
    {
      id: 'gauge-5',
      name: 'Step-Up 2FA Challenges',
      subtext: 'Pending biometric verification',
      pct: 11,
      value: '45 Challenged',
      color: '#eab308', // yellow / gold
      ringColor: 'stroke-yellow-500',
      textColor: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10'
    },
    {
      id: 'gauge-6',
      name: 'Geo-Velocity Discrepancy',
      subtext: 'Impossible travel delta',
      pct: 54,
      value: '54 Geo Flags',
      color: '#38bdf8', // sky blue
      ringColor: 'stroke-sky-500',
      textColor: 'text-sky-400',
      bgColor: 'bg-sky-500/10'
    }
  ];

  // Helper for Circular SVG Gauge
  const renderCircleGauge = (pct: number, colorClass: string, textVal: string | number, size = 52) => {
    const strokeWidth = 4.5;
    const radius = (size - strokeWidth * 2) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (pct / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Background Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-slate-800"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Foreground Progress Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className={colorClass}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            style={{ transition: 'stroke-dashoffset 0.8s ease' }}
          />
        </svg>
        <span className="absolute text-[11px] font-black font-mono text-white">
          {textVal}
        </span>
      </div>
    );
  };

  // Recent Incident Feeds for Right Column
  const recentIncidentTrends = [
    { id: 'INC-901', time: '20.2804', desc: 'Credential stuffing attack on UPI Gateway', amount: '₹1,25,000', severity: 'CRITICAL', status: 'INTERCEPTED' },
    { id: 'INC-902', time: '20.2008', desc: 'Unusual amount spike (+480%) from London Proxy', amount: '₹84,000', severity: 'HIGH', status: 'CHALLENGED' },
    { id: 'INC-903', time: '20.2006', desc: 'Impossible travel velocity (1,120 km/h) jump', amount: '₹96,000', severity: 'CRITICAL', status: 'BLOCKED' }
  ];

  return (
    <div className="w-full bg-slate-950 text-slate-100 rounded-3xl border border-slate-800/90 shadow-2xl overflow-hidden font-sans select-none">
      
      {/* Top Window Bar (Matching exact futuristic monitor frame in screenshot) */}
      <div className="bg-slate-950 px-4 sm:px-6 py-3 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
            <h1 className="text-sm sm:text-base font-black text-white uppercase tracking-wider font-mono flex items-center space-x-2">
              <span className="text-cyan-400">TrustPay AI</span>
              <span className="text-slate-500">/</span>
              <span>Cyber Threat Operations Center</span>
            </h1>
          </div>
          <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800/60">
            DEFCON 2 • ACTIVE MONITORING
          </span>
        </div>

        {/* Window controls / quick actions */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-slate-400">
            <span>Latency: <strong className="text-emerald-400">{tickerTime}ms</strong></span>
            <span className="text-slate-700">|</span>
            <span>Nodes: <strong className="text-cyan-400">{threatNodes.length} Active</strong></span>
          </div>

          <div className="flex items-center space-x-1.5 pl-2 border-l border-slate-800">
            <button 
              onClick={onOpenSimulation}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800 text-xs font-mono flex items-center space-x-1 transition"
              title="Simulate Attack"
            >
              <Zap className="w-3.5 h-3.5 fill-amber-400" />
              <span className="hidden sm:inline text-[11px] font-bold">Inject Threat</span>
            </button>
            <div className="flex items-center space-x-1 text-slate-500">
              <span className="p-1 hover:text-white cursor-pointer"><Minus className="w-3.5 h-3.5" /></span>
              <span className="p-1 hover:text-white cursor-pointer"><Square className="w-3 h-3" /></span>
              <span className="p-1 hover:text-rose-400 cursor-pointer"><X className="w-3.5 h-3.5" /></span>
            </div>
          </div>
        </div>
      </div>

      {/* Main 3-Column Responsive Grid (Left: Demo Data Telemetry Gauges | Center: Threat Map & Verdicts | Right: Anomaly & Trends) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-slate-800">
        
        {/* ========================================================= */}
        {/* LEFT COLUMN: DEMO DATA / TELEMETRY GAUGES (3 Cols on XL) */}
        {/* ========================================================= */}
        <div className="lg:col-span-3 bg-slate-950/80 border-b lg:border-b-0 lg:border-r border-slate-800/80 p-4 sm:p-5 flex flex-col justify-between space-y-4">
          
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800/60">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-200 font-mono">
                  Demo Data Telemetry
                </h2>
              </div>
              <span className="text-[10px] font-mono text-slate-500">Live Sensors</span>
            </div>

            {/* List of 6 Telemetry Items with Circular Rings */}
            <div className="space-y-3">
              {telemetryGauges.map((g) => (
                <div
                  key={g.id}
                  className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition flex items-center justify-between group cursor-pointer"
                  onClick={() => {
                    if (g.id === 'gauge-2') setActiveFilter('CRITICAL');
                    else if (g.id === 'gauge-3' || g.id === 'gauge-6') setActiveFilter('VELOCITY');
                    else setActiveFilter('ALL');
                  }}
                >
                  <div className="flex items-center space-x-3 pr-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full`} style={{ backgroundColor: g.color }} />
                        <h3 className="text-xs font-bold text-slate-200 group-hover:text-white transition">
                          {g.name}
                        </h3>
                      </div>
                      <p className="text-[10px] text-slate-400 font-sans leading-tight">
                        {g.subtext}
                      </p>
                      <div className="text-[11px] font-mono font-black" style={{ color: g.color }}>
                        {g.value}
                      </div>
                    </div>
                  </div>

                  {/* Circular Ring Progress Meter */}
                  <div className="flex-shrink-0">
                    {renderCircleGauge(g.pct, g.ringColor, `${g.pct}%`, 46)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Summary Metric in Left Rail */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 text-xs font-mono space-y-1.5">
            <div className="flex items-center justify-between text-slate-400">
              <span>Prevention Engine</span>
              <span className="text-emerald-400 font-bold">99.8% ACCURACY</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full w-[98.8%]" />
            </div>
            <div className="text-[10px] text-slate-500 pt-0.5 flex justify-between">
              <span>Avg Scoring Speed: 14ms</span>
              <span>False Positives: 1.2%</span>
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* CENTER COLUMN: THREAT MAP & FLAGGED DECISIONS (6 Cols on XL) */}
        {/* ========================================================= */}
        <div className="lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-slate-950">
          
          {/* Top Center: "Fraud Fraud Detection" Interactive World Hologram Map */}
          <div className="p-4 sm:p-5 flex-1 flex flex-col border-b border-slate-800/80">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                <h2 className="text-xs font-black uppercase tracking-wider text-white font-mono">
                  Fraud Detection • Global Attack Vector Map
                </h2>
              </div>

              {/* Map Filter Chips */}
              <div className="flex items-center space-x-1.5 text-[10px] font-mono font-bold">
                <button
                  onClick={() => setActiveFilter('ALL')}
                  className={`px-2 py-0.5 rounded transition ${
                    activeFilter === 'ALL' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  ALL NODES
                </button>
                <button
                  onClick={() => setActiveFilter('CRITICAL')}
                  className={`px-2 py-0.5 rounded transition ${
                    activeFilter === 'CRITICAL' ? 'bg-rose-500 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  CRITICAL ONLY
                </button>
                <button
                  onClick={() => setActiveFilter('VELOCITY')}
                  className={`px-2 py-0.5 rounded transition ${
                    activeFilter === 'VELOCITY' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  VELOCITY ARCS
                </button>
              </div>
            </div>

            {/* Interactive Futuristic SVG World Map Canvas */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] rounded-2xl bg-[#070b14] border border-cyan-950/70 overflow-hidden flex items-center justify-center p-2 shadow-inner">
              
              {/* High-Tech Grid Lines Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              
              {/* Radar Scanner Radial Gradient Glow */}
              <div className="absolute w-72 h-72 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

              {/* SVG Vector Map Container */}
              <svg 
                className="w-full h-full max-h-[320px] filter drop-shadow-[0_0_8px_rgba(6,182,212,0.15)]" 
                viewBox="0 0 1000 500" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Lat/Long Grid Curves */}
                <path d="M 50 250 L 950 250" stroke="#1e293b" strokeWidth="0.75" strokeDasharray="4 4" />
                <path d="M 500 50 L 500 450" stroke="#1e293b" strokeWidth="0.75" strokeDasharray="4 4" />
                <circle cx="500" cy="250" r="220" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="2 4" />

                {/* Vector Continents (High Fidelity Stylized Shapes) */}
                {/* North America */}
                <path 
                  d="M 120 90 Q 180 80 260 100 Q 290 140 270 200 Q 230 240 180 260 Q 150 220 120 180 Z" 
                  fill="#131e33" 
                  stroke="#1e3a5f" 
                  strokeWidth="1.2" 
                />
                {/* Central / South America */}
                <path 
                  d="M 230 260 Q 280 290 320 340 Q 340 420 290 460 Q 260 400 240 330 Z" 
                  fill="#131e33" 
                  stroke="#1e3a5f" 
                  strokeWidth="1.2" 
                />
                {/* Europe */}
                <path 
                  d="M 440 90 Q 520 80 560 130 Q 530 180 470 180 Q 430 140 440 90 Z" 
                  fill="#131e33" 
                  stroke="#1e3a5f" 
                  strokeWidth="1.2" 
                />
                {/* Africa */}
                <path 
                  d="M 450 190 Q 550 180 570 260 Q 550 380 490 410 Q 440 330 450 190 Z" 
                  fill="#131e33" 
                  stroke="#1e3a5f" 
                  strokeWidth="1.2" 
                />
                {/* Asia / Eurasia */}
                <path 
                  d="M 550 90 Q 750 70 850 140 Q 820 250 750 270 Q 640 270 560 180 Z" 
                  fill="#131e33" 
                  stroke="#1e3a5f" 
                  strokeWidth="1.2" 
                />
                {/* Indian Subcontinent */}
                <path 
                  d="M 640 220 Q 700 230 690 310 Q 650 330 630 270 Z" 
                  fill="#172540" 
                  stroke="#2563eb" 
                  strokeWidth="1.4" 
                />
                {/* Australia */}
                <path 
                  d="M 800 340 Q 890 330 900 390 Q 850 430 790 400 Z" 
                  fill="#131e33" 
                  stroke="#1e3a5f" 
                  strokeWidth="1.2" 
                />

                {/* Animated Attack Vector Connecting Arcs */}
                {attackArcs.map((arc, idx) => {
                  const x1 = (arc.from.x / 100) * 1000;
                  const y1 = (arc.from.y / 100) * 500;
                  const x2 = (arc.to.x / 100) * 1000;
                  const y2 = (arc.to.y / 100) * 500;
                  const midX = (x1 + x2) / 2;
                  const midY = Math.min(y1, y2) - 60;

                  return (
                    <g key={idx}>
                      <path
                        d={`M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`}
                        stroke={arc.color}
                        strokeWidth="2"
                        strokeDasharray="6 4"
                        fill="none"
                        className="animate-pulse"
                        opacity="0.85"
                      />
                      {/* Particle along path */}
                      <circle cx={midX} cy={midY + 20} r="3" fill={arc.color} className="animate-ping" />
                    </g>
                  );
                })}

                {/* Threat Nodes on Map */}
                {threatNodes.map((node) => {
                  const cx = (node.x / 100) * 1000;
                  const cy = (node.y / 100) * 500;
                  const isCrit = node.level === 'CRITICAL';
                  const isHigh = node.level === 'HIGH';
                  const color = isCrit ? '#f43f5e' : isHigh ? '#f59e0b' : '#10b981';

                  if (activeFilter === 'CRITICAL' && !isCrit) return null;

                  return (
                    <g 
                      key={node.id} 
                      className="cursor-pointer group"
                      onClick={() => setSelectedNode(node)}
                    >
                      {/* Pulsing Ripple */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isCrit ? 14 : 9}
                        fill={color}
                        opacity="0.25"
                        className="animate-ping"
                      />
                      {/* Inner Node */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isCrit ? 6 : 4.5}
                        fill={color}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      {/* City Name Label */}
                      <text
                        x={cx}
                        y={cy - 10}
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="11"
                        fontWeight="bold"
                        fontFamily="monospace"
                        className="pointer-events-none shadow-md"
                      >
                        {node.city}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Selected Node Floating Cyber Tooltip */}
              {selectedNode && (
                <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-xs p-3.5 rounded-xl bg-slate-900/95 border border-cyan-500/80 shadow-2xl backdrop-blur-md text-xs space-y-2 animate-in fade-in zoom-in duration-150 z-20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 font-black text-white font-mono">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{selectedNode.city}, {selectedNode.country}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedNode(null)} 
                      className="text-slate-400 hover:text-white p-0.5"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Threat Vector:</span>
                      <strong className="text-rose-400 font-mono">{selectedNode.type}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Risk Score:</span>
                      <strong className="text-rose-400 font-mono font-bold">{selectedNode.riskScore}/100</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Origin IP:</span>
                      <span className="text-cyan-300 font-mono">{selectedNode.ip}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Customer:</span>
                      <span className="text-slate-200 font-sans">{selectedNode.customerName}</span>
                    </div>
                  </div>

                  <div className="pt-1.5 border-t border-slate-800 flex justify-end">
                    <button
                      onClick={() => {
                        const tx = transactions.find(t => t.id === selectedNode.matchedTxId || t.riskLevel === selectedNode.level);
                        if (tx) onSelectTransaction(tx);
                      }}
                      className="px-2.5 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[10px] flex items-center space-x-1 transition"
                    >
                      <span>Examine Telemetry</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Bottom Center: "Flagged & Blocked Transactions" + Circular Speed Arc & 4 Decision Rows */}
          <div className="p-4 sm:p-5 bg-slate-950">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <h2 className="text-xs font-black uppercase tracking-wider text-white font-mono">
                  Flagged & Blocked Transactions Matrix
                </h2>
              </div>
              <span className="text-[10px] font-mono text-slate-400">Real-Time Quarantine</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              
              {/* Radial Response Gauge / Speedometer (Left of Blocked Panel) */}
              <div className="sm:col-span-4 p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col items-center justify-center text-center space-y-1">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" className="stroke-slate-800" strokeWidth="8" fill="transparent" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="stroke-rose-500"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset="60"
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-base font-black font-mono text-white">&lt;50ms</span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase">Response</span>
                  </div>
                </div>
                <div className="text-[11px] font-mono font-bold text-slate-300">
                  Real-time Intercept Rate: <strong className="text-emerald-400">99.4%</strong>
                </div>
              </div>

              {/* 4 Decision Rows (Right of Blocked Panel matching screenshot layout) */}
              <div className="sm:col-span-8 space-y-2">
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <div>
                      <div className="font-bold text-white text-[11px]">Malicious Threat Intercepts</div>
                      <div className="text-[10px] text-slate-400">Zero-Day Automated Botnet / ATO</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 font-mono text-[10px] font-extrabold border border-rose-800/60">
                    INSTANT FREEZE
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <div>
                      <div className="font-bold text-white text-[11px]">Rule Heuristic Triggers</div>
                      <div className="text-[10px] text-slate-400">Velocity Surge &gt; 5x User 30d Baseline</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 font-mono text-[10px] font-extrabold border border-amber-800/60">
                    STEP-UP 2FA
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-500" />
                    <div>
                      <div className="font-bold text-white text-[11px]">High-Risk Real-Time Rejections</div>
                      <div className="text-[10px] text-slate-400">Known Proxy / TOR Exit Node Subnet</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono text-[10px] font-extrabold border border-cyan-800/60">
                    IP BLACKLIST
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: ANOMALY & TREND STACKS (3 Cols on XL) */}
        {/* ========================================================= */}
        <div className="lg:col-span-3 bg-slate-950/80 p-4 sm:p-5 flex flex-col justify-between space-y-4">
          
          {/* Box 1: "Anomaly Detection" High-Frequency Pulse Chart */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-1.5 font-black text-white font-mono">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                <span>Anomaly Detection</span>
              </div>
              <div className="flex items-center space-x-1 text-slate-500">
                <span className="cursor-pointer hover:text-white"><Square className="w-3 h-3" /></span>
                <span className="cursor-pointer hover:text-white"><X className="w-3 h-3" /></span>
              </div>
            </div>

            {/* Jagged Anomaly Pulse SVG */}
            <div className="h-24 w-full bg-slate-950 rounded-xl border border-slate-800/80 p-1 relative overflow-hidden flex items-end">
              <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                {/* Upper Anomaly Limit line */}
                <line x1="0" y1="20" x2="200" y2="20" stroke="#f43f5e" strokeDasharray="3 3" strokeWidth="0.75" />
                {/* Gradient Fill */}
                <defs>
                  <linearGradient id="anomalyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 65 L 20 60 L 40 68 L 60 55 L 80 62 L 95 15 L 110 50 L 130 60 L 150 25 L 165 45 L 180 58 L 200 40 L 200 80 L 0 80 Z"
                  fill="url(#anomalyGrad)"
                />
                {/* Cyan Jagged Stroke */}
                <path
                  d="M 0 65 L 20 60 L 40 68 L 60 55 L 80 62 L 95 15 L 110 50 L 130 60 L 150 25 L 165 45 L 180 58 L 200 40"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                />
                {/* Peak Anomaly Dot */}
                <circle cx="95" cy="15" r="3.5" fill="#f43f5e" className="animate-ping" />
                <circle cx="95" cy="15" r="2.5" fill="#f43f5e" />
              </svg>
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>Threshold: 75 pts</span>
              <span className="text-rose-400 font-bold">14 Spikes Today</span>
            </div>
          </div>

          {/* Box 2: "Fraud & Discrepancy Trends" Incident List */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-1.5 font-black text-white font-mono">
                <TrendingUp className="w-3.5 h-3.5 text-rose-400" />
                <span>Fraud & Discrepancy Trends</span>
              </div>
              <div className="flex items-center space-x-1 text-slate-500">
                <span className="cursor-pointer hover:text-white"><Square className="w-3 h-3" /></span>
                <span className="cursor-pointer hover:text-white"><X className="w-3 h-3" /></span>
              </div>
            </div>

            <div className="space-y-2">
              {recentIncidentTrends.map((inc) => (
                <div key={inc.id} className="p-2 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1 text-xs">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-cyan-400 font-bold">{inc.time}</span>
                    <span className="text-rose-400 font-black">{inc.amount}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 line-clamp-1">{inc.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Box 3: "Fraud Pattern Trends" (Spline Curves) */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-1.5 font-black text-white font-mono">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Fraud Pattern Trends</span>
              </div>
              <div className="flex items-center space-x-1 text-slate-500">
                <span className="cursor-pointer hover:text-white"><Square className="w-3 h-3" /></span>
                <span className="cursor-pointer hover:text-white"><X className="w-3 h-3" /></span>
              </div>
            </div>

            {/* Smooth Spline Curve */}
            <div className="h-16 w-full bg-slate-950 rounded-xl border border-slate-800/80 p-1 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 200 60" preserveAspectRatio="none">
                <path
                  d="M 0 50 Q 50 20 100 45 T 200 15"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                />
                <circle cx="200" cy="15" r="3" fill="#06b6d4" />
              </svg>
            </div>
          </div>

          {/* Box 4: Velocity Index Trends */}
          <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-1 font-mono font-bold text-slate-300 text-[11px]">
                <Clock className="w-3 h-3 text-cyan-400" />
                <span>Velocity Score Curve</span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold">1h Moving Avg</span>
            </div>
            <div className="h-12 w-full bg-slate-950 rounded-lg border border-slate-800/80 p-1 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 200 40" preserveAspectRatio="none">
                <path
                  d="M 0 35 Q 40 30 80 10 T 160 25 T 200 5"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>

        </div>

      </div>

      {/* ========================================================= */}
      {/* BOTTOM TICKER / AI INSIGHTS & RECOMMENDATIONS (Screenshot Match) */}
      {/* ========================================================= */}
      <div className="bg-slate-950 px-4 sm:px-6 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-mono border-t border-slate-800">
        
        {/* Left AI Ticker */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="flex items-center space-x-2 px-2.5 py-1 rounded-lg bg-indigo-950 text-cyan-300 border border-indigo-800/60 flex-shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold font-sans">AI Insights & Recommendations:</span>
          </div>
          <p className="text-slate-300 font-sans text-xs truncate max-w-xl">
            Autonomous threat reasoning flagged coordinated UPI credential-stuffing cluster across 4 merchant nodes. Automated rate-limits engaged.
          </p>
        </div>

        {/* Right AI Engine Status */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center space-x-2 text-slate-400 text-[11px]">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Gemini 3.7 Flash Engine</span>
            <span className="text-cyan-400 font-bold">{tickerTime}s</span>
          </div>

          <button
            onClick={onOpenKnowledge}
            className="px-3 py-1 rounded-lg bg-cyan-600/90 hover:bg-cyan-500 text-slate-950 font-black text-xs transition active:scale-95 shadow-md font-sans"
          >
            Review SOP Policy
          </button>
        </div>

      </div>

    </div>
  );
};
