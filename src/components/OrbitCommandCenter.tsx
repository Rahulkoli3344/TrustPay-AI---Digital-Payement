import React, { useState, useEffect } from 'react';
import { 
  Info, 
  Search, 
  Bell, 
  Zap, 
  ArrowUpRight, 
  Home, 
  ArrowLeftRight, 
  Users, 
  FileText, 
  Shield, 
  BadgeDollarSign, 
  Network, 
  PanelLeftClose,
  ChevronRight,
  TrendingUp,
  Activity,
  CheckCircle2,
  Sparkles,
  Lock,
  RotateCw,
  Share2,
  Plus,
  Copy,
  SlidersHorizontal,
  Layers,
  ChevronUp
} from 'lucide-react';
import { CreatePayoutModal } from './modals/CreatePayoutModal';
import { ReviewQueueModal, QueueItem } from './modals/ReviewQueueModal';
import { ReconciliationModal } from './modals/ReconciliationModal';
import { FailureLogModal } from './modals/FailureLogModal';
import { FraudShieldControlsModal } from './modals/FraudShieldControlsModal';
import { QuickSearchModal } from './modals/QuickSearchModal';

export const OrbitCommandCenter: React.FC = () => {
  // Navigation active tab
  const [activeNav, setActiveNav] = useState<string>('home');
  const [timeframe, setTimeframe] = useState<'Day' | 'Week' | 'Month' | 'Quarter'>('Week');
  
  // Modals state
  const [isCreatePayoutOpen, setIsCreatePayoutOpen] = useState(false);
  const [isReviewQueueOpen, setIsReviewQueueOpen] = useState(false);
  const [isReconciliationOpen, setIsReconciliationOpen] = useState(false);
  const [isFailureLogOpen, setIsFailureLogOpen] = useState(false);
  const [isControlsOpen, setIsControlsOpen] = useState(false);
  const [isQuickSearchOpen, setIsQuickSearchOpen] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<string | null>(null);

  // Dynamic Volume and Analytics based on timeframe
  const analyticsData = {
    Day: { total: '$284,920', growth: '+4.2%', points: [30, 45, 60, 50, 90, 40, 55] },
    Week: { total: '$1,034,892', growth: '12.4%', points: [38, 48, 72, 42, 168, 52, 58] },
    Month: { total: '$4,320,190', growth: '+18.6%', points: [120, 140, 160, 130, 240, 180, 210] },
    Quarter: { total: '$14,890,500', growth: '+22.1%', points: [350, 410, 480, 420, 680, 510, 590] }
  };

  // Real-time Queue State
  const [queueItems, setQueueItems] = useState<QueueItem[]>([
    {
      id: 'TRACE-4231.5',
      recipient: 'ACMP Inc',
      amount: 18420,
      status: 'Compliance hold',
      riskScore: 82,
      flagReason: 'Velocity surge (+340%) and unusual high-value batch dispatch from unverified workstation.',
      rail: 'FedWire',
      timestamp: '2 mins ago'
    },
    {
      id: 'TRACE-4230.1',
      recipient: 'NovaPay',
      amount: 6120,
      status: 'In review',
      riskScore: 48,
      flagReason: 'Beneficiary account changed in past 24 hours. Step-up confirmation pending.',
      rail: 'ACH Transfer',
      timestamp: '6 mins ago'
    },
    {
      id: 'TRACE-4229.8',
      recipient: 'Zetta LLC',
      amount: 2980,
      status: 'Queued',
      riskScore: 14,
      flagReason: 'Normal recurring contractor payroll. Scheduled for batch release.',
      rail: 'Local RTP',
      timestamp: '9 mins ago'
    }
  ]);

  // Live queue pulse animation
  const [liveWaitingCount, setLiveWaitingCount] = useState(18);

  // Keyboard shortcut listener (⌘K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsQuickSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle new payout creation
  const handleCreatePayout = (payout: any) => {
    const newItem: QueueItem = {
      id: `TRACE-${Math.floor(Math.random() * 9000 + 1000)}`,
      recipient: payout.company || payout.recipient,
      amount: payout.amount,
      status: payout.amount > 50000 ? 'Compliance hold' : 'Queued',
      riskScore: payout.amount > 50000 ? 74 : 18,
      flagReason: payout.amount > 50000 ? 'Amount exceeds standard auto-clear ceiling.' : 'Verified recipient baseline.',
      rail: payout.rail,
      timestamp: 'Just now'
    };
    setQueueItems(prev => [newItem, ...prev]);
    setLiveWaitingCount(prev => prev + 1);
  };

  // Handle release / reject in queue
  const handleReleaseItem = (id: string) => {
    setQueueItems(prev => prev.map(item => item.id === id ? { ...item, status: 'Released' } : item));
    setLiveWaitingCount(prev => Math.max(0, prev - 1));
  };

  const handleRejectItem = (id: string) => {
    setQueueItems(prev => prev.filter(item => item.id !== id));
    setLiveWaitingCount(prev => Math.max(0, prev - 1));
  };

  return (
    <div className="min-h-screen bg-[#070b11] text-slate-100 font-sans flex flex-col items-center justify-start p-2 sm:p-4 md:p-6 select-none">
      
      {/* Outer Window Frame (Matching high-fidelity browser/app shell in image) */}
      <div className="w-full max-w-[1360px] bg-[#0b1118] border border-[#172538] rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col">
        
        {/* Top Safari/Browser Navigation Mockup Bar */}
        <div className="bg-[#0e1622] px-4 py-2.5 border-b border-[#182637] flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 text-slate-500">
              <span className="p-1 hover:text-slate-200 cursor-pointer rounded transition">‹</span>
              <span className="p-1 hover:text-slate-200 cursor-pointer rounded transition">›</span>
            </div>
            <div className="flex items-center space-x-2 pl-2 border-l border-[#1f3148] text-slate-400">
              <span className="cursor-pointer hover:text-white">📖</span>
              <span className="text-[11px] font-medium tracking-tight hover:text-white cursor-pointer">AA</span>
            </div>
          </div>

          {/* Central URL pill */}
          <div className="flex items-center space-x-2 px-6 py-1 rounded-lg bg-[#080d14] border border-[#1a293c] text-[11px] text-slate-300 font-mono">
            <span>app.orbitpayout.io/command-center</span>
            <Lock className="w-3 h-3 text-slate-400" />
          </div>

          <div className="flex items-center space-x-3 text-slate-400">
            <RotateCw className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
            <Share2 className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
            <Plus className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
            <Copy className="w-3.5 h-3.5 hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Dashboard Shell Container: Left Sidebar + Main App Content */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* ========================================================= */}
          {/* LEFT SLIM ICON SIDEBAR */}
          {/* ========================================================= */}
          <aside className="w-16 sm:w-18 bg-[#090e15] border-r border-[#152335] flex flex-col items-center justify-between py-5 px-2 flex-shrink-0">
            
            {/* Top Brand Logo */}
            <div className="flex flex-col items-center space-y-7">
              {/* OrbitPayout Continuous Loop Logo (Mint / Teal) */}
              <div 
                onClick={() => setActiveNav('home')}
                className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer group hover:scale-105 transition"
                title="OrbitPayout Command Center"
              >
                <svg className="w-8 h-8 text-[#2dd4bf] drop-shadow-[0_0_8px_rgba(45,212,191,0.4)]" viewBox="0 0 40 40" fill="none">
                  {/* Outer smooth continuous loop */}
                  <path 
                    d="M20 6C12.268 6 6 12.268 6 20C6 27.732 12.268 34 20 34C24.5 34 28.5 31.8 31 28.5C31.8 27.4 31.2 26 29.8 26C28.8 26 27.8 26.6 27.2 27.4C25.4 29.6 22.8 31 20 31C13.9249 31 9 26.0751 9 20C9 13.9249 13.9249 9 20 9C26.0751 9 31 13.9249 31 20C31 21.2 29.8 22 28.5 22C27.2 22 26 21.2 26 20C26 16.6863 23.3137 14 20 14C16.6863 14 14 16.6863 14 20C14 23.3137 16.6863 26 20 26C21.4 26 22 27.2 22 28.5C22 29.8 21.4 31 20 31" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                  />
                  <circle cx="20" cy="20" r="3.5" fill="#2dd4bf" />
                </svg>
              </div>

              {/* Vertical Navigation Icons */}
              <nav className="flex flex-col items-center space-y-3">
                {/* 1. Home (Active in screenshot) */}
                <button
                  onClick={() => setActiveNav('home')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition relative ${
                    activeNav === 'home'
                      ? 'bg-[#152336] text-[#38bdf8] shadow-inner border border-[#1e3450]'
                      : 'text-slate-400 hover:text-white hover:bg-[#101924]'
                  }`}
                  title="Dashboard"
                >
                  <Home className="w-5 h-5" />
                </button>

                {/* 2. Transactions / Transfers */}
                <button
                  onClick={() => { setActiveNav('transfers'); setIsReviewQueueOpen(true); }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                    activeNav === 'transfers'
                      ? 'bg-[#152336] text-[#38bdf8]'
                      : 'text-slate-400 hover:text-white hover:bg-[#101924]'
                  }`}
                  title="Transfers & Payouts"
                >
                  <ArrowLeftRight className="w-5 h-5" />
                </button>

                {/* 3. Recipients / Team */}
                <button
                  onClick={() => { setActiveNav('recipients'); setIsQuickSearchOpen(true); }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                    activeNav === 'recipients'
                      ? 'bg-[#152336] text-[#38bdf8]'
                      : 'text-slate-400 hover:text-white hover:bg-[#101924]'
                  }`}
                  title="Recipients Directory"
                >
                  <Users className="w-5 h-5" />
                </button>

                {/* 4. Reports / Ledger */}
                <button
                  onClick={() => { setActiveNav('reports'); setIsReconciliationOpen(true); }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                    activeNav === 'reports'
                      ? 'bg-[#152336] text-[#38bdf8]'
                      : 'text-slate-400 hover:text-white hover:bg-[#101924]'
                  }`}
                  title="Reconciliation Ledger"
                >
                  <FileText className="w-5 h-5" />
                </button>

                {/* 5. Fraud Shield */}
                <button
                  onClick={() => { setActiveNav('shield'); setIsControlsOpen(true); }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                    activeNav === 'shield'
                      ? 'bg-[#152336] text-[#38bdf8]'
                      : 'text-slate-400 hover:text-white hover:bg-[#101924]'
                  }`}
                  title="Fraud Shield Settings"
                >
                  <Shield className="w-5 h-5" />
                </button>

                {/* 6. Dollar / Treasury */}
                <button
                  onClick={() => { setActiveNav('treasury'); setIsCreatePayoutOpen(true); }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                    activeNav === 'treasury'
                      ? 'bg-[#152336] text-[#38bdf8]'
                      : 'text-slate-400 hover:text-white hover:bg-[#101924]'
                  }`}
                  title="Treasury & Rails"
                >
                  <BadgeDollarSign className="w-5 h-5" />
                </button>

                {/* 7. Network / Rails */}
                <button
                  onClick={() => { setActiveNav('network'); setIsReconciliationOpen(true); }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition ${
                    activeNav === 'network'
                      ? 'bg-[#152336] text-[#38bdf8]'
                      : 'text-slate-400 hover:text-white hover:bg-[#101924]'
                  }`}
                  title="Payment Rails Map"
                >
                  <Network className="w-5 h-5" />
                </button>
              </nav>
            </div>

            {/* Bottom Collapse Sidebar Button */}
            <button 
              className="w-9 h-9 rounded-lg border border-[#1b2b3e] bg-[#0c131d] flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#142030] transition"
              title="Toggle Sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </aside>

          {/* ========================================================= */}
          {/* MAIN APP CONTENT */}
          {/* ========================================================= */}
          <div className="flex-1 bg-[#0b1118] overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
            
            {/* ------------------------------------------------------- */}
            {/* 1. TOP HEADER ROW */}
            {/* ------------------------------------------------------- */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              
              {/* Title & Info */}
              <div className="flex items-center space-x-2.5">
                <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Command Center
                </h1>
                <button 
                  onClick={() => setIsControlsOpen(true)}
                  className="w-5 h-5 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition"
                  title="About OrbitPayout Command Center"
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>

              {/* Search Bar & Header Actions */}
              <div className="flex items-center space-x-3.5 w-full sm:w-auto justify-between sm:justify-end">
                
                {/* Search Input (Triggers Quick Search Modal) */}
                <div 
                  onClick={() => setIsQuickSearchOpen(true)}
                  className="flex items-center space-x-2.5 px-3.5 py-2 rounded-xl bg-[#0e1622] border border-[#19283a] hover:border-[#253b54] text-xs text-slate-400 w-full sm:w-72 md:w-80 cursor-pointer transition shadow-inner"
                >
                  <Search className="w-4 h-4 text-slate-400" />
                  <span className="flex-1 truncate text-slate-400">Search payouts, Trace ID, recipients...</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-[#152233] border border-[#1f324a] text-[10px] font-mono text-slate-400">
                    ⌘K
                  </kbd>
                </div>

                {/* Create Payout Button (Emerald / Green) */}
                <button
                  onClick={() => setIsCreatePayoutOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#10b981] hover:bg-[#059669] active:scale-95 text-slate-950 font-semibold text-xs transition flex items-center space-x-1.5 shadow-md shadow-emerald-500/20 whitespace-nowrap"
                >
                  <span>Create payout</span>
                </button>

                {/* Bell notification */}
                <button 
                  onClick={() => setIsReviewQueueOpen(true)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#111c29] transition relative"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-2 right-2 ring-2 ring-[#0b1118]" />
                </button>

                {/* Lightning Quick Action */}
                <button 
                  onClick={() => setIsControlsOpen(true)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#111c29] transition"
                  title="Instant Shield Settings"
                >
                  <Zap className="w-4 h-4" />
                </button>

                {/* Profile Avatar with Green Status Dot */}
                <div className="relative cursor-pointer group">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-[#233850] ring-2 ring-[#10b981]/30">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                      alt="Operator Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Green status badge */}
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] ring-2 ring-[#0b1118] absolute bottom-0 right-0" />
                </div>

              </div>

            </header>

            {/* ------------------------------------------------------- */}
            {/* 2. TOP METRIC CARDS ROW (4 CARDS) */}
            {/* ------------------------------------------------------- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              
              {/* CARD 1: Payout Health */}
              <div className="p-5 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-4 relative group hover:border-[#243952] transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Payout Health</span>
                  <span className="flex items-center space-x-1.5 text-[11px] font-bold text-[#10b981] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span>GOOD</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    99.92%
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-[#2dd4bf] font-medium">
                    <span>▲</span>
                    <span>0.04 pp (VS last 7 days)</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setIsFailureLogOpen(true)}
                    className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 transition group-hover:text-[#38bdf8]"
                  >
                    <span>View failure log</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* CARD 2: Exceptions */}
              <div className="p-5 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-4 relative group hover:border-[#243952] transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Exceptions</span>
                  <span className="flex items-center space-x-1.5 text-[11px] font-bold text-[#f59e0b] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                    <span>ATTENTION</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      2
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Compliance holds
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setIsReviewQueueOpen(true)}
                    className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 transition group-hover:text-[#38bdf8]"
                  >
                    <span>Review queue</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* CARD 3: Today's Volume */}
              <div className="p-5 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-4 relative group hover:border-[#243952] transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Today's Volume</span>
                  <span className="flex items-center space-x-1.5 text-[11px] font-bold text-[#10b981] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span>GOOD</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      $284,920
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Total paid today
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setIsReviewQueueOpen(true)}
                    className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 transition group-hover:text-[#38bdf8]"
                  >
                    <span>Review queue</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* CARD 4: Reconciliation */}
              <div className="p-5 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-4 relative group hover:border-[#243952] transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">Reconciliation</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-slate-400 max-w-[120px] leading-relaxed">
                    Reconciled successfully (24h)
                  </div>

                  {/* Circular Radial Gauge (98.7%) */}
                  <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
                      {/* Background Ring */}
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        className="stroke-[#18293d]"
                        strokeWidth="5"
                        fill="transparent"
                      />
                      {/* Foreground Progress Ring */}
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        stroke="#60a5fa"
                        strokeWidth="5"
                        strokeDasharray="163.36"
                        strokeDashoffset="2.1"
                        strokeLinecap="round"
                        fill="transparent"
                      />
                    </svg>
                    <span className="absolute text-xs font-bold font-mono text-white">
                      98.7%
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setIsReconciliationOpen(true)}
                    className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 transition group-hover:text-[#38bdf8]"
                  >
                    <span>Open ledger</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* ------------------------------------------------------- */}
            {/* 3. MIDDLE ROW: PAYOUT ANALYTICS (LEFT) + REAL-TIME QUEUE (RIGHT) */}
            {/* ------------------------------------------------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              
              {/* LEFT CARD: Payout Analytics (8 cols) */}
              <div className="lg:col-span-8 p-5 sm:p-6 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-6">
                
                {/* Header with Title & Timeframe Selector */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-sm font-semibold text-slate-200">
                    Payout Analytics
                  </h2>

                  {/* Day / Week / Month / Quarter Pills */}
                  <div className="flex items-center p-1 rounded-xl bg-[#090f17] border border-[#162436] text-xs font-medium self-start sm:self-center">
                    {(['Day', 'Week', 'Month', 'Quarter'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTimeframe(t)}
                        className={`px-3 py-1 rounded-lg transition ${
                          timeframe === t
                            ? 'bg-[#152336] text-white font-semibold shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Big Metric Display: $1,034,892 + 12.4% badge */}
                <div className="flex items-center space-x-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono">
                    {analyticsData[timeframe].total}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#10b981]/15 text-[#10b981] text-xs font-bold border border-[#10b981]/30 flex items-center space-x-1 font-mono">
                    <span>▲</span>
                    <span>{analyticsData[timeframe].growth}</span>
                  </span>
                </div>

                {/* Glowing Smooth Wave SVG Chart */}
                <div className="relative w-full h-56 sm:h-64 pt-4">
                  
                  {/* Y-Axis Guidelines & Labels */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[11px] font-mono text-slate-400 pr-2">
                    <div className="flex items-center justify-between border-b border-[#152336]/60 pb-1">
                      <span>$200k</span>
                      <div className="w-full ml-3 border-b border-[#152336]/40" />
                    </div>
                    <div className="flex items-center justify-between border-b border-[#152336]/60 pb-1">
                      <span>$150k</span>
                      <div className="w-full ml-3 border-b border-[#152336]/40" />
                    </div>
                    <div className="flex items-center justify-between border-b border-[#152336]/60 pb-1">
                      <span>$100k</span>
                      <div className="w-full ml-3 border-b border-[#152336]/40" />
                    </div>
                    <div className="flex items-center justify-between border-b border-[#152336]/60 pb-1">
                      <span>$50k</span>
                      <div className="w-full ml-3 border-b border-[#152336]/40" />
                    </div>
                    <div className="flex items-center justify-between pb-1">
                      <span>$0</span>
                      <div className="w-full ml-3 border-b border-[#152336]/40" />
                    </div>
                  </div>

                  {/* SVG Wave Line & Area */}
                  <svg 
                    className="w-full h-full pl-12 pr-4 overflow-visible" 
                    viewBox="0 0 700 200" 
                    preserveAspectRatio="none"
                  >
                    <defs>
                      {/* Wave Gradient Glow Fill */}
                      <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Area under wave */}
                    <path
                      d="M 0 170 
                         C 50 160, 70 145, 110 145 
                         C 150 145, 170 135, 220 135 
                         C 270 135, 290 150, 330 150 
                         C 370 150, 390 120, 440 60 
                         C 470 20, 500 155, 550 155 
                         C 600 155, 650 150, 700 150 
                         L 700 200 L 0 200 Z"
                      fill="url(#waveGradient)"
                    />

                    {/* Smooth glowing top wave stroke */}
                    <path
                      d="M 0 170 
                         C 50 160, 70 145, 110 145 
                         C 150 145, 170 135, 220 135 
                         C 270 135, 290 150, 330 150 
                         C 370 150, 390 120, 440 60 
                         C 470 20, 500 155, 550 155 
                         C 600 155, 650 150, 700 150"
                      fill="none"
                      stroke="#60a5fa"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      className="filter drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]"
                    />
                  </svg>

                  {/* Marker Badges on the Wave (Matching screenshot positions) */}
                  <div className="absolute inset-0 pl-12 pr-4 pointer-events-none">
                    
                    {/* Mon Badges: Yellow '1' + Blue '3' */}
                    <div className="absolute left-[8%] bottom-[32%] flex flex-col items-center space-y-1 pointer-events-auto cursor-pointer">
                      <span className="w-4 h-4 rounded-full bg-[#f59e0b] text-slate-950 font-bold text-[9px] flex items-center justify-center shadow-md">
                        1
                      </span>
                      <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white font-bold text-[9px] flex items-center justify-center shadow-md">
                        3
                      </span>
                    </div>

                    {/* Tue Badge: Blue '5' */}
                    <div className="absolute left-[22%] bottom-[36%] pointer-events-auto cursor-pointer">
                      <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white font-bold text-[9px] flex items-center justify-center shadow-md">
                        5
                      </span>
                    </div>

                    {/* Wed Badges: Yellow '2' + Blue '2' */}
                    <div className="absolute left-[36%] bottom-[38%] flex flex-col items-center space-y-1 pointer-events-auto cursor-pointer">
                      <span className="w-4 h-4 rounded-full bg-[#f59e0b] text-slate-950 font-bold text-[9px] flex items-center justify-center shadow-md">
                        2
                      </span>
                      <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white font-bold text-[9px] flex items-center justify-center shadow-md">
                        2
                      </span>
                    </div>

                    {/* Thu Badge: Blue '2' */}
                    <div className="absolute left-[50%] bottom-[30%] pointer-events-auto cursor-pointer">
                      <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white font-bold text-[9px] flex items-center justify-center shadow-md">
                        2
                      </span>
                    </div>

                    {/* Fri Peak Callout: Overdue: 1 (#4231.5) + Blue '9' */}
                    <div className="absolute left-[64%] top-[12%] flex flex-col items-center space-y-1 pointer-events-auto cursor-pointer group">
                      {/* Overdue Tooltip Bubble */}
                      <div 
                        onClick={() => setIsReviewQueueOpen(true)}
                        className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-[#0e1622] border border-[#243a54] text-[10px] font-mono text-slate-200 shadow-xl"
                      >
                        <span className="w-3.5 h-3.5 rounded-full bg-[#f59e0b] text-slate-950 font-bold text-[8px] flex items-center justify-center">
                          1
                        </span>
                        <span className="font-semibold text-slate-200">Overdue: 1 (#4231.5)</span>
                      </div>
                      
                      {/* Blue Peak Circle '9' */}
                      <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white font-bold text-[9px] flex items-center justify-center shadow-md">
                        9
                      </span>
                    </div>

                    {/* Sat Badge: Blue '1' */}
                    <div className="absolute left-[79%] bottom-[28%] pointer-events-auto cursor-pointer">
                      <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white font-bold text-[9px] flex items-center justify-center shadow-md">
                        1
                      </span>
                    </div>

                    {/* Sun Badge: Blue '1' */}
                    <div className="absolute left-[92%] bottom-[30%] pointer-events-auto cursor-pointer">
                      <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white font-bold text-[9px] flex items-center justify-center shadow-md">
                        1
                      </span>
                    </div>

                  </div>

                </div>

                {/* X-Axis Day Labels */}
                <div className="flex justify-between pl-12 pr-4 text-xs text-slate-400 font-mono pt-1 border-t border-[#152336]/60">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>

              </div>

              {/* RIGHT CARD: Real-time Queue (4 cols) */}
              <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-5">
                
                {/* Header: Real-time Queue + • Live */}
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-200">
                    Real-time Queue
                  </h2>
                  <span className="flex items-center space-x-1.5 text-[11px] font-bold text-[#10b981] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping" />
                    <span>Live</span>
                  </span>
                </div>

                {/* 18 Waiting + Mini Soundwave sparkline */}
                <div className="flex items-center space-x-3">
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-3xl font-extrabold text-white tracking-tight font-mono">
                      {liveWaitingCount}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Waiting
                    </span>
                  </div>

                  {/* Sparkline Wave Pulse */}
                  <div className="flex-1 h-6 flex items-center justify-center pl-2">
                    <svg className="w-full h-5" viewBox="0 0 120 20" fill="none">
                      <path
                        d="M 0 10 Q 15 4 30 10 T 60 10 T 90 4 T 120 10"
                        stroke="#38bdf8"
                        strokeWidth="1.5"
                        fill="none"
                        className="animate-pulse"
                      />
                      <circle cx="90" cy="4" r="2.5" fill="#38bdf8" />
                    </svg>
                  </div>
                </div>

                {/* Subtle Dotted Divider */}
                <div className="border-b border-dashed border-[#1a293c]" />

                {/* Real-time Queue Item Rows */}
                <div className="space-y-3.5">
                  {/* Row 1: ACMP Inc */}
                  <div 
                    onClick={() => setIsReviewQueueOpen(true)}
                    className="flex items-center justify-between text-xs cursor-pointer group hover:bg-[#121d2b] p-1.5 -mx-1.5 rounded-xl transition"
                  >
                    <span className="font-semibold text-slate-200 group-hover:text-white transition">
                      ACMP Inc
                    </span>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-mono font-bold text-white">$18,420</span>
                        {/* Amber indicator line/dot */}
                        <div className="w-6 h-0.5 bg-[#f59e0b] rounded-full" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#152233] text-slate-300 text-[11px] font-medium border border-[#1f334d]">
                        Compliance hold
                      </span>
                    </div>
                  </div>

                  {/* Row 2: NovaPay */}
                  <div 
                    onClick={() => setIsReviewQueueOpen(true)}
                    className="flex items-center justify-between text-xs cursor-pointer group hover:bg-[#121d2b] p-1.5 -mx-1.5 rounded-xl transition"
                  >
                    <span className="font-semibold text-slate-200 group-hover:text-white transition">
                      NovaPay
                    </span>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-mono font-bold text-white">$6,120</span>
                        {/* Cyan indicator line/dot */}
                        <div className="w-6 h-0.5 bg-[#38bdf8] rounded-full" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#152233] text-slate-300 text-[11px] font-medium border border-[#1f334d]">
                        In review
                      </span>
                    </div>
                  </div>

                  {/* Row 3: Zetta LLC */}
                  <div 
                    onClick={() => setIsReviewQueueOpen(true)}
                    className="flex items-center justify-between text-xs cursor-pointer group hover:bg-[#121d2b] p-1.5 -mx-1.5 rounded-xl transition"
                  >
                    <span className="font-semibold text-slate-200 group-hover:text-white transition">
                      Zetta LLC
                    </span>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-mono font-bold text-white">$2,980</span>
                        {/* Cyan indicator line/dot */}
                        <div className="w-6 h-0.5 bg-[#38bdf8] rounded-full" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#152233] text-slate-300 text-[11px] font-medium border border-[#1f334d]">
                        Queued
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Quick Action for Queue */}
                <div className="pt-2">
                  <button 
                    onClick={() => setIsReviewQueueOpen(true)}
                    className="w-full py-2 rounded-xl bg-[#121d2b] hover:bg-[#172537] text-xs font-semibold text-[#38bdf8] border border-[#1c2e42] transition text-center"
                  >
                    View All 18 Transactions in Transit →
                  </button>
                </div>

              </div>

            </div>

            {/* ------------------------------------------------------- */}
            {/* 4. BOTTOM ROW: TOP RAILS (LEFT) + FRAUD SHIELD (RIGHT) */}
            {/* ------------------------------------------------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              
              {/* LEFT CARD: Top Rails (5 cols) */}
              <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-4">
                
                {/* Header: Top Rails + ↗ */}
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-200">
                    Top Rails
                  </h2>
                  <button 
                    onClick={() => setIsReconciliationOpen(true)}
                    className="text-slate-400 hover:text-white p-1"
                    title="View Rails Matrix"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Rails Progress Bars */}
                <div className="space-y-4">
                  
                  {/* 1. ACH Transfer */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-medium">ACH Transfer</span>
                      <span className="font-mono font-bold text-white">$476k</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 h-3 rounded-full bg-[#152233] overflow-hidden">
                        <div className="h-full bg-[#7dd3fc] rounded-full w-[65%]" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 w-8 text-right">65%</span>
                    </div>
                  </div>

                  {/* 2. Wire */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-medium">Wire</span>
                      <span className="font-mono font-bold text-white">$289k</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 h-3 rounded-full bg-[#152233] overflow-hidden">
                        <div className="h-full bg-[#34d399] rounded-full w-[38%]" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 w-8 text-right">38%</span>
                    </div>
                  </div>

                  {/* 3. SEPA Instant */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-medium">SEPA Instant</span>
                      <span className="font-mono font-bold text-white">$176k</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 h-3 rounded-full bg-[#152233] overflow-hidden">
                        <div className="h-full bg-[#c084fc] rounded-full w-[33%]" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 w-8 text-right">33%</span>
                    </div>
                  </div>

                  {/* 4. Local RTP */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-200 font-medium">Local RTP</span>
                      <span className="font-mono font-bold text-white">$93k</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 h-3 rounded-full bg-[#152233] overflow-hidden">
                        <div className="h-full bg-[#fbbf24] rounded-full w-[24%]" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 w-8 text-right">24%</span>
                    </div>
                  </div>

                </div>

                {/* Footer: Updated 1m ago */}
                <div className="text-[11px] font-mono text-slate-400 pt-1">
                  Updated 1m ago
                </div>

              </div>

              {/* RIGHT CARD: Fraud Shield (7 cols) */}
              <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-[#0e1622] border border-[#18273a] flex flex-col justify-between space-y-6">
                
                {/* Header: Fraud Shield + • Activated */}
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-200">
                    Fraud Shield
                  </h2>
                  <span className="flex items-center space-x-1.5 text-[11px] font-bold text-[#10b981] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span>Activated</span>
                  </span>
                </div>

                {/* Main Middle Split (Left: Coverage & Auto-cleared bar | Right: 3D Segmented Arc Gauge) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Side: 78% Coverage | 92% SLA safety + Two-Tone Bar */}
                  <div className="md:col-span-7 space-y-4">
                    
                    {/* 78% Coverage | 92% SLA safety */}
                    <div className="flex items-baseline space-x-6">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-3xl font-extrabold text-white tracking-tight font-mono">
                          78%
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          Coverage
                        </span>
                      </div>

                      <div className="flex items-baseline space-x-2">
                        <span className="text-3xl font-extrabold text-white tracking-tight font-mono">
                          92%
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          SLA safety
                        </span>
                      </div>
                    </div>

                    {/* Payouts auto-cleared (24h) */}
                    <div className="space-y-1.5">
                      <span className="text-xs text-slate-400">
                        Payouts auto-cleared (24h)
                      </span>

                      {/* Two-tone capsule progress bar with $304,628 */}
                      <div className="w-full h-9 rounded-xl bg-[#142234] border border-[#1b2f48] overflow-hidden flex items-center relative">
                        {/* Solid light blue section with value */}
                        <div className="h-full bg-[#60a5fa] rounded-l-xl flex items-center justify-center px-4 z-10 w-[58%] text-xs font-mono font-bold text-slate-950">
                          $304,628
                        </div>

                        {/* Diagonal Striped pattern in remaining space */}
                        <div 
                          className="flex-1 h-full opacity-35" 
                          style={{
                            backgroundImage: 'repeating-linear-gradient(45deg, #38bdf8 0, #38bdf8 2px, transparent 0, transparent 8px)'
                          }}
                        />
                      </div>
                    </div>

                    {/* Open controls link */}
                    <div className="pt-1">
                      <button 
                        onClick={() => setIsControlsOpen(true)}
                        className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 transition group"
                      >
                        <span className="group-hover:text-[#38bdf8]">Open controls</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#38bdf8]" />
                      </button>
                    </div>

                  </div>

                  {/* Right Side: 3D Segmented Arc Gauge with Auto-approved 14, In review 4, Holds 12 */}
                  <div className="md:col-span-5 flex flex-col items-center justify-center">
                    
                    <div className="relative w-44 h-36 flex items-center justify-center">
                      
                      {/* SVG Multi-Segment Neon Arc */}
                      <svg className="w-full h-full" viewBox="0 0 180 140">
                        
                        {/* 1. Left Mint Green Arc Segment */}
                        <path
                          d="M 25 125 A 65 65 0 0 1 45 45"
                          fill="none"
                          stroke="#2dd4bf"
                          strokeWidth="10"
                          strokeLinecap="round"
                          className="filter drop-shadow-[0_0_6px_rgba(45,212,191,0.5)]"
                        />

                        {/* 2. Top Amber/Yellow Rounded Arc Segment */}
                        <path
                          d="M 62 30 A 65 65 0 0 1 118 30"
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="10"
                          strokeLinecap="round"
                          className="filter drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]"
                        />

                        {/* 3. Right Neon Blue Arc Segment */}
                        <path
                          d="M 135 45 A 65 65 0 0 1 155 125"
                          fill="none"
                          stroke="#60a5fa"
                          strokeWidth="10"
                          strokeLinecap="round"
                          className="filter drop-shadow-[0_0_6px_rgba(96,165,250,0.5)]"
                        />
                      </svg>

                      {/* Inside Breakdown Statistics */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center pt-5 space-y-0.5 text-center">
                        <div className="flex items-center space-x-2 text-xs">
                          <span className="text-slate-400">Auto-approved</span>
                          <span className="font-mono font-bold text-white">14</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs">
                          <span className="text-slate-400">In review</span>
                          <span className="font-mono font-bold text-white">4</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs">
                          <span className="text-slate-400">Holds</span>
                          <span className="font-mono font-bold text-white">12</span>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Bottom Right: Powered by: OrbitPayout */}
                <div className="flex items-center justify-end text-xs text-slate-400 space-x-1.5 pt-1">
                  <span>Powered by:</span>
                  <span className="font-semibold text-slate-200 flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-[#2dd4bf]" />
                    <span>OrbitPayout</span>
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ========================================================= */}
      {/* ALL INTERACTIVE MODALS */}
      {/* ========================================================= */}
      <CreatePayoutModal
        isOpen={isCreatePayoutOpen}
        onClose={() => setIsCreatePayoutOpen(false)}
        onSubmit={handleCreatePayout}
      />

      <ReviewQueueModal
        isOpen={isReviewQueueOpen}
        onClose={() => setIsReviewQueueOpen(false)}
        items={queueItems}
        onRelease={handleReleaseItem}
        onReject={handleRejectItem}
      />

      <ReconciliationModal
        isOpen={isReconciliationOpen}
        onClose={() => setIsReconciliationOpen(false)}
      />

      <FailureLogModal
        isOpen={isFailureLogOpen}
        onClose={() => setIsFailureLogOpen(false)}
      />

      <FraudShieldControlsModal
        isOpen={isControlsOpen}
        onClose={() => setIsControlsOpen(false)}
      />

      <QuickSearchModal
        isOpen={isQuickSearchOpen}
        onClose={() => setIsQuickSearchOpen(false)}
        onSelectResult={(query) => {
          setIsReviewQueueOpen(true);
        }}
      />

    </div>
  );
};
