import React, { useState } from 'react';
import { 
  Home,
  ArrowLeftRight,
  BarChart2,
  CreditCard,
  Send,
  Building2,
  Users,
  Settings,
  Search,
  Bell,
  MoreVertical,
  ChevronRight,
  ChevronLeft,
  Share2,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Plus,
  HelpCircle,
  Clock,
  Check,
  Smartphone,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

export const ValmaxDashboard: React.FC = () => {
  // Navigation
  const [activeNav, setActiveNav] = useState<'dashboard' | 'transactions' | 'analytics' | 'cards' | 'payment' | 'deposits' | 'team' | 'settings'>('dashboard');
  
  // Cards State
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [cards, setCards] = useState([
    {
      id: 'card-1',
      type: 'Phisical | USD',
      number: '**** **** **** 8946',
      cardholder: 'Eric Johnson',
      exp: '10/25',
      gradient: 'from-[#10b981] via-[#22c55e] to-[#4ade80]',
      balance: 4897,
      monthBudget: 7500,
      dailyLimit: 550,
      lastReplenish: 'Sep 1, 2023',
      nextReplenish: 'Oct 2, 2023'
    },
    {
      id: 'card-2',
      type: 'Virtual | EUR',
      number: '**** **** **** 4141',
      cardholder: 'Eric Johnson',
      exp: '04/27',
      gradient: 'from-[#0ea5e9] via-[#38bdf8] to-[#67e8f9]',
      balance: 19650,
      monthBudget: 25000,
      dailyLimit: 2000,
      lastReplenish: 'Sep 15, 2023',
      nextReplenish: 'Oct 15, 2023'
    }
  ]);

  // Statistics Chart Filter & Data
  const [statisticView, setStatisticView] = useState<'Week' | 'Month' | 'Year'>('Week');
  const [dateRange, setDateRange] = useState('Sep 21 - Sep 27');
  const [selectedPointIndex, setSelectedPointIndex] = useState(4); // default Sep 25

  const chartData = [
    { day: 'Sep 21', income: 380, expenses: 140, incomeFormatted: '$3,120.00', expFormatted: '$1,100.00' },
    { day: 'Sep 22', income: 420, expenses: 160, incomeFormatted: '$3,250.00', expFormatted: '$1,180.00' },
    { day: 'Sep 23', income: 510, expenses: 190, incomeFormatted: '$3,890.00', expFormatted: '$1,290.00' },
    { day: 'Sep 24', income: 460, expenses: 260, incomeFormatted: '$3,420.00', expFormatted: '$1,650.00' },
    { day: 'Sep 25', income: 530, expenses: 290, incomeFormatted: '$3,534.00', expFormatted: '$1,345.50', time: '10:15 AM' },
    { day: 'Sep 26', income: 480, expenses: 240, incomeFormatted: '$3,300.00', expFormatted: '$1,410.00' },
    { day: 'Sep 27', income: 520, expenses: 210, incomeFormatted: '$3,600.00', expFormatted: '$1,220.00' }
  ];

  // Team Members
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 'member-1',
      name: 'Eric Williamson',
      email: 'ericw@lexagency.com',
      role: 'CEO',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'member-2',
      name: 'Rebecka Johnson',
      email: 'erickw@lexagency.com',
      role: 'Office Manager',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
    }
  ]);

  // Upcoming Bills / Subscriptions
  const [bills, setBills] = useState([
    {
      id: 'bill-apple',
      name: 'Apple',
      type: 'Subsription',
      daysLeft: 2,
      price: '$30 /month',
      color: 'bg-[#18232c]',
      icon: 'apple'
    },
    {
      id: 'bill-adobe',
      name: 'Adobe',
      type: 'Subsription',
      daysLeft: 3,
      price: '$45 /month',
      color: 'bg-[#15272a]',
      icon: 'adobe'
    }
  ]);

  // Payment History
  const [transactions, setTransactions] = useState([
    {
      id: 'tx-1',
      name: 'Apple Inc.',
      code: '#264-479-14',
      type: 'Subscriptions',
      date: 'Tuesday, 21 Sep',
      time: '03:05 PM',
      status: 'In process',
      amount: -230.50,
      icon: 'apple'
    },
    {
      id: 'tx-2',
      name: 'Xerox',
      code: '#197-346-32',
      type: 'Service',
      date: 'Monday, 20 Sep',
      time: '06:17 PM',
      status: 'Completed',
      amount: -10.80,
      icon: 'xerox'
    }
  ]);

  // Fast Transfer State
  const [fromCard, setFromCard] = useState('Mastercard **** 1535');
  const [toAccount, setToAccount] = useState('**** **** **** 4141');
  const [transferAmount, setTransferAmount] = useState('1650');
  const [cvv, setCvv] = useState('***');
  const [isTransferring, setIsTransferring] = useState(false);
  const [transferSuccess, setTransferSuccess] = useState(false);

  // Modals & Interactivity
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [showNewMemberModal, setShowNewMemberModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount) return;
    setIsTransferring(true);
    setTimeout(() => {
      setIsTransferring(false);
      setTransferSuccess(true);
      
      // Append to payment history
      const newTx = {
        id: `tx-${Date.now()}`,
        name: 'Transfer Out',
        code: `#${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}`,
        type: 'Fast Transfer',
        date: 'Today',
        time: 'Just now',
        status: 'Completed',
        amount: -parseFloat(transferAmount),
        icon: 'transfer'
      };
      setTransactions(prev => [newTx, ...prev]);

      setTimeout(() => {
        setTransferSuccess(false);
      }, 2500);
    }, 800);
  };

  const currentCard = cards[activeCardIndex];

  return (
    <div className="min-h-screen bg-[#9bc4a5] text-slate-100 font-sans flex items-center justify-center p-2 sm:p-4 md:p-8 lg:p-12 select-none">
      
      {/* Outer Dashboard Window Canvas */}
      <div className="w-full max-w-[1380px] bg-[#0c151d] text-slate-200 rounded-[32px] shadow-[0_25px_70px_rgba(0,0,0,0.65)] border border-[#162534] overflow-hidden flex flex-col lg:flex-row relative">
        
        {/* ========================================================= */}
        {/* 1. LEFT SIDEBAR NAVIGATION */}
        {/* ========================================================= */}
        <aside className="w-full lg:w-64 bg-[#0a1118] border-r border-[#152230] p-6 flex flex-col justify-between flex-shrink-0">
          
          <div className="space-y-8">
            {/* Bank Brand Logo */}
            <div className="flex items-center space-x-2.5 px-2 py-1">
              <span className="text-sm font-extrabold tracking-widest text-white uppercase font-sans">
                VALMAX BANK
              </span>
            </div>

            {/* Nav Menu Items */}
            <nav className="space-y-1.5">
              
              {/* Dashboard (Active Pill with Green Accent and Rounded Background) */}
              <button
                onClick={() => setActiveNav('dashboard')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-semibold transition ${
                  activeNav === 'dashboard'
                    ? 'bg-[#152732] text-white shadow-sm border border-[#1e3b4a]'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${activeNav === 'dashboard' ? 'bg-[#22c55e] text-slate-950 font-bold' : 'text-slate-400'}`}>
                  <Home className="w-3.5 h-3.5" />
                </div>
                <span>Dashboard</span>
              </button>

              {/* Transactions */}
              <button
                onClick={() => setActiveNav('transactions')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                  activeNav === 'transactions'
                    ? 'bg-[#152732] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <ArrowLeftRight className="w-4 h-4 ml-1" />
                <span className="ml-1">Transactions</span>
              </button>

              {/* Analitics */}
              <button
                onClick={() => setActiveNav('analytics')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                  activeNav === 'analytics'
                    ? 'bg-[#152732] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <BarChart2 className="w-4 h-4 ml-1" />
                <span className="ml-1">Analitics</span>
              </button>

              {/* Cards */}
              <button
                onClick={() => setActiveNav('cards')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                  activeNav === 'cards'
                    ? 'bg-[#152732] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <CreditCard className="w-4 h-4 ml-1" />
                <span className="ml-1">Cards</span>
              </button>

              {/* Payment */}
              <button
                onClick={() => setActiveNav('payment')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                  activeNav === 'payment'
                    ? 'bg-[#152732] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <Send className="w-4 h-4 ml-1" />
                <span className="ml-1">Payment</span>
              </button>

              {/* Deposits */}
              <button
                onClick={() => setActiveNav('deposits')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                  activeNav === 'deposits'
                    ? 'bg-[#152732] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <Building2 className="w-4 h-4 ml-1" />
                <span className="ml-1">Deposits</span>
              </button>

              {/* Team */}
              <button
                onClick={() => setActiveNav('team')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                  activeNav === 'team'
                    ? 'bg-[#152732] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <Users className="w-4 h-4 ml-1" />
                <span className="ml-1">Team</span>
              </button>

              {/* Settings */}
              <button
                onClick={() => setActiveNav('settings')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-xs font-medium transition ${
                  activeNav === 'settings'
                    ? 'bg-[#152732] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-[#101b26]'
                }`}
              >
                <Settings className="w-4 h-4 ml-1" />
                <span className="ml-1">Settings</span>
              </button>

            </nav>
          </div>

          {/* Bottom Left: Premium Subscription Box (Tilted Neon Card in reference) */}
          <div className="mt-8 pt-4">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#0f1d1f] via-[#0d1620] to-[#0a1219] border border-[#1b313d] p-5 overflow-hidden group hover:border-[#22c55e]/50 transition shadow-xl">
              
              {/* Neon Green Glow Orb */}
              <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-[#22c55e]/35 blur-2xl pointer-events-none group-hover:bg-[#22c55e]/50 transition" />
              
              {/* Subtle top light reflection */}
              <div className="relative z-10 space-y-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-white leading-snug">
                    Premium<br />Subscription
                  </h4>
                  <div className="text-lg font-bold text-[#22c55e] font-sans">
                    $120
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button 
                    onClick={() => setShowPremiumModal(true)}
                    className="px-4 py-2 rounded-xl bg-[#14232c] hover:bg-[#1b2f3b] text-xs font-medium text-white transition border border-[#1f3747]"
                  >
                    Start now
                  </button>

                  <button 
                    onClick={() => setShowPremiumModal(true)}
                    className="w-8 h-8 rounded-full bg-[#14232c] hover:bg-[#22c55e] hover:text-slate-950 text-slate-300 flex items-center justify-center transition border border-[#1f3747]"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </aside>

        {/* ========================================================= */}
        {/* 2. CENTER CONTENT (Dashboard, Card Balance, Payment Statistic, Payment History) */}
        {/* ========================================================= */}
        <main className="flex-1 p-6 md:p-8 space-y-7 overflow-y-auto">
          
          {/* Top Header Bar */}
          <header className="flex items-center justify-between">
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              Dashboard
            </h1>

            {/* Top Right Action Icons */}
            <div className="flex items-center space-x-2">
              <button className="w-9 h-9 rounded-full bg-[#121e29] border border-[#192b3a] flex items-center justify-center text-slate-400 hover:text-white transition">
                <Search className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-full bg-[#121e29] border border-[#192b3a] flex items-center justify-center text-slate-400 hover:text-white transition relative">
                <Bell className="w-4 h-4" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] absolute top-2.5 right-2.5" />
              </button>
              <button className="w-9 h-9 rounded-full bg-[#121e29] border border-[#192b3a] flex items-center justify-center text-slate-400 hover:text-white transition">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Card Balance Section */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-300">
              Card balance
            </h2>

            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-5">
              
              {/* Vibrant Neon Physical Card */}
              <div 
                onClick={() => setActiveCardIndex(prev => (prev + 1) % cards.length)}
                className={`w-full md:w-72 h-44 rounded-3xl p-5 flex flex-col justify-between cursor-pointer transition transform hover:scale-[1.02] shadow-2xl bg-gradient-to-br ${currentCard.gradient} text-slate-950 relative overflow-hidden`}
              >
                {/* Subtle pattern background */}
                <div className="absolute inset-0 bg-black/5 mix-blend-overlay pointer-events-none" />

                {/* Top Card Row */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                    <span className="text-xs font-bold tracking-tight text-slate-900">
                      {currentCard.type}
                    </span>
                  </div>
                  {/* Card Chip Symbol */}
                  <div className="w-6 h-5 rounded border border-slate-900/40 flex items-center justify-center opacity-80">
                    <div className="w-3 h-2 border-t border-b border-slate-900/40" />
                  </div>
                </div>

                {/* Card Number */}
                <div className="text-sm font-bold tracking-widest font-mono text-slate-900 z-10">
                  {currentCard.number}
                </div>

                {/* Bottom Card Holder & Exp */}
                <div className="flex items-end justify-between z-10">
                  <div>
                    <span className="text-[10px] text-slate-800/80 block uppercase tracking-wider font-semibold">
                      Cardholder
                    </span>
                    <span className="text-xs font-bold text-slate-950">
                      {currentCard.cardholder}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-800/80 block uppercase tracking-wider font-semibold">
                      Exp.
                    </span>
                    <span className="text-xs font-bold text-slate-950">
                      {currentCard.exp}
                    </span>
                  </div>
                </div>
              </div>

              {/* Add New Card Mini Column / Plus Tab */}
              <button 
                onClick={() => setShowAddCardModal(true)}
                className="hidden md:flex flex-col items-center justify-center w-12 h-44 rounded-2xl bg-[#0e1922] border border-[#162736] text-slate-400 hover:text-white hover:bg-[#142330] transition group"
                title="Add new card"
              >
                <Plus className="w-5 h-5 group-hover:scale-110 transition" />
              </button>

              {/* Total Balance & Replenishment Metadata */}
              <div className="flex-1 bg-[#0c1620] border border-[#162736] rounded-3xl p-5 flex flex-col justify-between space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs text-slate-400 font-medium">Total Balance</span>
                    <div className="text-3xl font-extrabold text-white tracking-tight mt-0.5">
                      ${currentCard.balance.toLocaleString()}
                    </div>
                  </div>

                  {/* Replenishment dates */}
                  <div className="text-xs text-slate-400 space-y-1 sm:text-right">
                    <div>
                      <span className="text-slate-400">Last replenishment </span>
                      <strong className="text-slate-200">{currentCard.lastReplenish}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Next replenishment </span>
                      <strong className="text-slate-200">{currentCard.nextReplenish}</strong>
                    </div>
                  </div>
                </div>

                {/* Month Budget & Daily Limit */}
                <div className="flex items-center space-x-6 text-xs pt-1 border-t border-[#142230]">
                  <div>
                    <span className="text-slate-400">Month budget </span>
                    <strong className="text-white">${currentCard.monthBudget.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Daily limit </span>
                    <strong className="text-white">${currentCard.dailyLimit}</strong>
                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* Payment Statistic Section */}
          <section className="bg-[#0b141d] border border-[#162635] rounded-3xl p-6 space-y-5">
            
            {/* Header & View Switchers */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-200">
                Payment Statistic
              </h2>

              <div className="flex items-center space-x-3 text-xs">
                {/* Date range picker pill */}
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#0f1a24] border border-[#192b3a] text-slate-300">
                  <button className="text-slate-400 hover:text-white">‹</button>
                  <span className="font-medium text-[11px]">{dateRange}</span>
                  <button className="text-slate-400 hover:text-white">›</button>
                </div>

                {/* Week/Month dropdown */}
                <button 
                  onClick={() => setStatisticView(prev => prev === 'Week' ? 'Month' : 'Week')}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#0f1a24] border border-[#192b3a] text-slate-300 hover:text-white transition font-medium text-[11px]"
                >
                  <span>{statisticView}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Interactive Multi-Line Chart with Floating Tooltip */}
            <div className="relative w-full h-56 pt-2 select-none">
              
              {/* Y-Axis Guidelines ($750, $500, $250, 0) */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[10px] text-slate-400 font-mono pr-2">
                <div className="flex items-center justify-between border-b border-[#142332]/50 pb-1">
                  <span>$750</span>
                  <div className="w-full ml-3 border-b border-[#142332]/30" />
                </div>
                <div className="flex items-center justify-between border-b border-[#142332]/50 pb-1">
                  <span>$500</span>
                  <div className="w-full ml-3 border-b border-[#142332]/30" />
                </div>
                <div className="flex items-center justify-between border-b border-[#142332]/50 pb-1">
                  <span>$250</span>
                  <div className="w-full ml-3 border-b border-[#142332]/30" />
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span>0</span>
                  <div className="w-full ml-3 border-b border-[#142332]/30" />
                </div>
              </div>

              {/* SVG Two Line Curves (Green for Income, Coral/Pink for Expenses) */}
              <svg className="w-full h-full pl-10 pr-4 overflow-visible" viewBox="0 0 600 180" preserveAspectRatio="none">
                
                {/* 1. Green Income Line Curve */}
                <path
                  d="M 10 135 L 105 130 L 200 85 L 295 110 L 390 75 L 485 100 L 580 85"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 2. Coral/Pink Expenses Line Curve */}
                <path
                  d="M 10 160 L 105 155 L 200 148 L 295 135 L 390 120 L 485 140 L 580 145"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Vertical Dotted Guideline at Selected Point (Sep 25) */}
                <line
                  x1="390"
                  y1="20"
                  x2="390"
                  y2="175"
                  stroke="#22c55e"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.6"
                />

                {/* Dot for Income on Sep 25 */}
                <circle cx="390" cy="75" r="5" fill="#22c55e" stroke="#0b141d" strokeWidth="2" />
                
                {/* Dot for Expenses on Sep 25 */}
                <circle cx="390" cy="120" r="5" fill="#f43f5e" stroke="#0b141d" strokeWidth="2" />
              </svg>

              {/* Floating Tooltip Box matching screenshot (Sep 25, 2023, 10:15 AM) */}
              <div className="absolute left-[58%] sm:left-[62%] top-[10%] -translate-x-1/2 p-3 rounded-2xl bg-[#0f1d27]/95 border border-[#1d3545] shadow-2xl backdrop-blur-md text-xs space-y-2 w-48 z-20">
                <div className="text-[10px] text-slate-400 font-mono">
                  Sep 25, 2023, 10:15 AM
                </div>

                <div className="space-y-1.5 text-xs">
                  {/* Income row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-4 h-4 rounded-full bg-[#22c55e]/20 text-[#22c55e] flex items-center justify-center text-[10px]">
                        ↑
                      </div>
                      <span className="text-slate-300 text-[11px]">Income</span>
                    </div>
                    <span className="font-bold text-white font-mono">$3,534.00</span>
                  </div>

                  {/* Expenses row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-4 h-4 rounded-full bg-[#f43f5e]/20 text-[#f43f5e] flex items-center justify-center text-[10px]">
                        ↓
                      </div>
                      <span className="text-slate-300 text-[11px]">Expenses</span>
                    </div>
                    <span className="font-bold text-white font-mono">$1,345.50</span>
                  </div>
                </div>
              </div>

            </div>

            {/* X-Axis Labels (Sep 21, Sep 22, Sep 23, Sep 24, Sep 25, Sep 26, Sep 27) */}
            <div className="flex justify-between pl-10 pr-4 text-xs text-slate-400 font-mono pt-1">
              {chartData.map((pt, idx) => (
                <button
                  key={pt.day}
                  onClick={() => setSelectedPointIndex(idx)}
                  className={`hover:text-white transition ${selectedPointIndex === idx ? 'text-white font-bold' : 'text-slate-400'}`}
                >
                  {pt.day}
                </button>
              ))}
            </div>

          </section>

          {/* Payment History Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-200">
                Payment History
              </h2>
              <button className="text-xs text-slate-400 hover:text-white transition flex items-center space-x-1">
                <span>View all</span>
                <span>›</span>
              </button>
            </div>

            {/* Table / List */}
            <div className="bg-[#0b141d] border border-[#162635] rounded-3xl p-2 sm:p-4 divide-y divide-[#142332]">
              
              {/* Header Row */}
              <div className="hidden sm:grid grid-cols-12 text-[11px] text-slate-400 font-medium px-4 py-2">
                <span className="col-span-4">Name</span>
                <span className="col-span-2">Type</span>
                <span className="col-span-3">Date</span>
                <span className="col-span-2">Status</span>
                <span className="col-span-1 text-right">Amount</span>
              </div>

              {/* Transactions */}
              {transactions.map((tx) => (
                <div key={tx.id} className="grid grid-cols-1 sm:grid-cols-12 items-center px-4 py-3.5 hover:bg-[#0f1b26] transition rounded-2xl gap-2 sm:gap-0">
                  
                  {/* Name + Code */}
                  <div className="col-span-4 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-[#14222f] border border-[#1d3244] flex items-center justify-center text-slate-300 flex-shrink-0">
                      {tx.icon === 'apple' ? (
                        <span className="text-sm"></span>
                      ) : tx.icon === 'xerox' ? (
                        <span className="text-[10px] font-black text-rose-400">xerox</span>
                      ) : (
                        <ArrowLeftRight className="w-3.5 h-3.5 text-cyan-400" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{tx.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{tx.code}</div>
                    </div>
                  </div>

                  {/* Type */}
                  <div className="col-span-2 text-xs text-slate-300">
                    {tx.type}
                  </div>

                  {/* Date */}
                  <div className="col-span-3 text-xs text-slate-400">
                    <div>{tx.date}</div>
                    <div className="text-[10px] text-slate-400">{tx.time}</div>
                  </div>

                  {/* Status */}
                  <div className="col-span-2">
                    <span className={`inline-flex items-center space-x-1 text-xs font-medium ${
                      tx.status === 'In process' 
                        ? 'text-amber-400' 
                        : 'text-[#22c55e]'
                    }`}>
                      <span>{tx.status === 'In process' ? '▲' : '▼'}</span>
                      <span>{tx.status}</span>
                    </span>
                  </div>

                  {/* Amount */}
                  <div className="col-span-1 text-right font-mono text-xs font-semibold text-rose-400">
                    -${Math.abs(tx.amount).toFixed(2)}
                  </div>

                </div>
              ))}

            </div>
          </section>

        </main>

        {/* ========================================================= */}
        {/* 3. RIGHT SIDEBAR (Team Structure, Upcoming Bills, Fast Transfer) */}
        {/* ========================================================= */}
        <aside className="w-full lg:w-80 bg-[#0a1118] border-l border-[#152230] p-6 space-y-7 flex-shrink-0">
          
          {/* Top: Team Structure */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">Team Structure</h3>
                <p className="text-[11px] text-slate-400">Add people for budget management</p>
              </div>
              <button 
                onClick={() => setShowNewMemberModal(true)}
                className="w-7 h-7 rounded-full bg-[#121e29] hover:bg-[#192b3a] border border-[#192b3a] flex items-center justify-center text-slate-300 transition"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Header: Name / Role */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium px-1">
              <span>Name</span>
              <span>Role</span>
            </div>

            {/* Member List */}
            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-2 rounded-2xl hover:bg-[#101b26] transition">
                  <div className="flex items-center space-x-2.5">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      className="w-8 h-8 rounded-full object-cover border border-[#1c3042]"
                    />
                    <div>
                      <div className="text-xs font-semibold text-white">{member.name}</div>
                      <div className="text-[10px] text-slate-400">{member.email}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-medium text-slate-300">{member.role}</span>
                    <button className="text-slate-400 hover:text-white">
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Middle: Upcoming Bills (Card Overlap matching screenshot) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">Upcoming Bills</h3>
                <p className="text-[11px] text-slate-400">Pay bills and utility services in just a couple</p>
              </div>
            </div>

            {/* Overlapping Subscription Cards */}
            <div className="relative h-44 flex items-center justify-start pt-2">
              
              {/* 1. Apple Subscription Card (Back Layer) */}
              <div className="w-36 h-40 rounded-3xl bg-[#0f1d24] border border-[#182f3a] p-4 flex flex-col justify-between shadow-lg relative group hover:z-20 transition">
                <div className="flex items-center justify-between">
                  <div className="w-7 h-7 rounded-full bg-black/40 flex items-center justify-center text-white text-xs">
                    
                  </div>
                  <button className="text-slate-400 hover:text-white">
                    <MoreVertical className="w-3 h-3" />
                  </button>
                </div>

                <div>
                  <div className="text-xs font-semibold text-white">Apple</div>
                  <div className="text-[10px] text-slate-400">Subsription</div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-slate-400">2 day left</div>
                  <div className="text-xs font-bold text-white">$30 <span className="text-[10px] font-normal text-slate-400">/month</span></div>
                  
                  {/* Dashes Indicator */}
                  <div className="flex space-x-1 pt-1">
                    <div className="w-3.5 h-1 rounded-full bg-white" />
                    <div className="w-3.5 h-1 rounded-full bg-white" />
                    <div className="w-3.5 h-1 rounded-full bg-slate-700" />
                  </div>
                </div>
              </div>

              {/* 2. Adobe Subscription Card (Front Overlapping Layer) */}
              <div className="w-38 h-44 rounded-3xl bg-[#122828] border border-[#1c3e3e] p-4 flex flex-col justify-between shadow-2xl absolute left-28 top-0 z-10 transition transform hover:scale-105">
                <div className="flex items-center justify-between">
                  <div className="w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-[#22c55e] font-black text-xs">
                    A
                  </div>
                  <button className="text-slate-400 hover:text-white">
                    <MoreVertical className="w-3 h-3" />
                  </button>
                </div>

                <div>
                  <div className="text-xs font-semibold text-white">Adobe</div>
                  <div className="text-[10px] text-slate-400">Subsription</div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-slate-400">3 days left</div>
                  <div className="text-xs font-bold text-white">$45 <span className="text-[10px] font-normal text-slate-400">/month</span></div>
                  
                  {/* Dashes Indicator */}
                  <div className="flex space-x-1 pt-1">
                    <div className="w-3.5 h-1 rounded-full bg-white" />
                    <div className="w-3.5 h-1 rounded-full bg-white" />
                    <div className="w-3.5 h-1 rounded-full bg-slate-700" />
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Bottom: Fast Transfer Box */}
          <section className="space-y-4 pt-1">
            <h3 className="text-sm font-semibold text-white">Fast Transfer</h3>

            <form onSubmit={handleTransfer} className="space-y-3 text-xs">
              
              {/* From Card */}
              <div className="flex items-center justify-between">
                <span className="text-slate-400">From</span>
                <div className="flex items-center space-x-2">
                  <span className="text-white font-medium">{fromCard}</span>
                  <span className="text-slate-400 font-mono">$19,650</span>
                </div>
              </div>

              {/* To Account input */}
              <div className="flex items-center justify-between">
                <span className="text-slate-400">To</span>
                <input
                  type="text"
                  value={toAccount}
                  onChange={(e) => setToAccount(e.target.value)}
                  className="bg-transparent text-right font-mono text-white focus:outline-none focus:text-[#22c55e] transition"
                />
              </div>

              {/* Amount & CVV row */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#0f1a24] border border-[#192b3a]">
                  <span className="text-slate-400 text-[11px]">Amount</span>
                  <div className="flex items-center font-bold text-white font-mono">
                    <span>$</span>
                    <input
                      type="text"
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      className="w-14 bg-transparent text-right focus:outline-none text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#0f1a24] border border-[#192b3a]">
                  <span className="text-slate-400 text-[11px]">CVV</span>
                  <div className="flex items-center space-x-1">
                    <input
                      type="password"
                      maxLength={3}
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      className="w-8 bg-transparent text-right font-mono text-white focus:outline-none"
                    />
                    <HelpCircle className="w-3 h-3 text-slate-400 cursor-pointer" />
                  </div>
                </div>
              </div>

              {/* Transfer CTA Button + Clock button */}
              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="submit"
                  disabled={isTransferring}
                  className="flex-1 py-3 rounded-2xl bg-[#22c55e] hover:bg-[#16a34a] active:scale-95 text-slate-950 font-bold text-xs transition flex items-center justify-center shadow-lg shadow-emerald-500/20"
                >
                  {isTransferring ? 'Processing...' : transferSuccess ? 'Transferred ✓' : 'Transfer'}
                </button>

                <button
                  type="button"
                  className="w-11 h-11 rounded-2xl bg-[#0f1a24] hover:bg-[#152330] border border-[#192b3a] flex items-center justify-center text-slate-400 hover:text-white transition"
                  title="Schedule transfer"
                >
                  <Clock className="w-4 h-4" />
                </button>
              </div>

            </form>
          </section>

        </aside>

      </div>

      {/* ========================================================= */}
      {/* INTERACTIVE MODALS */}
      {/* ========================================================= */}
      {/* 1. Add New Card Modal */}
      {showAddCardModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-[#0c151d] border border-[#1a2e3f] rounded-3xl p-6 space-y-4 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">Issue New Valmax Card</h3>
              <button onClick={() => setShowAddCardModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Card Type</label>
                <select className="w-full bg-[#101c27] border border-[#1a2e3f] rounded-xl px-3 py-2.5 text-white">
                  <option>Virtual Corporate | USD</option>
                  <option>Physical Black Card | EUR</option>
                  <option>Travel Multi-Currency | GBP</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Monthly Spending Limit ($)</label>
                <input type="number" defaultValue="5000" className="w-full bg-[#101c27] border border-[#1a2e3f] rounded-xl px-3 py-2 text-white" />
              </div>

              <button 
                onClick={() => {
                  const newCard = {
                    id: `card-${Date.now()}`,
                    type: 'Virtual | USD',
                    number: `**** **** **** ${Math.floor(1000 + Math.random() * 9000)}`,
                    cardholder: 'Eric Johnson',
                    exp: '12/28',
                    gradient: 'from-[#8b5cf6] via-[#a855f7] to-[#d946ef]',
                    balance: 5000,
                    monthBudget: 10000,
                    dailyLimit: 1000,
                    lastReplenish: 'Today',
                    nextReplenish: 'Nov 1, 2023'
                  };
                  setCards(prev => [...prev, newCard]);
                  setActiveCardIndex(cards.length);
                  setShowAddCardModal(false);
                }}
                className="w-full py-3 rounded-2xl bg-[#22c55e] text-slate-950 font-bold text-xs hover:bg-[#16a34a] transition mt-4"
              >
                Create Card Instantly
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Premium Subscription Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-[#0c151d] border border-[#1a2e3f] rounded-3xl p-6 space-y-4 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#22c55e]" />
                <h3 className="text-base font-bold">Valmax Premium Tier</h3>
              </div>
              <button onClick={() => setShowPremiumModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Unlock unlimited 0% foreign exchange fees, dedicated VIP concierge, 2.5% cashback on all travel and corporate SaaS expenses.
            </p>

            <div className="p-4 rounded-2xl bg-[#11202c] border border-[#1b3447] text-center space-y-1">
              <div className="text-2xl font-black text-[#22c55e]">$120 / month</div>
              <div className="text-[11px] text-slate-400">Cancel or upgrade anytime without penalties</div>
            </div>

            <button 
              onClick={() => setShowPremiumModal(false)}
              className="w-full py-3 rounded-2xl bg-[#22c55e] text-slate-950 font-bold text-xs hover:bg-[#16a34a] transition"
            >
              Activate Premium Plan
            </button>
          </div>
        </div>
      )}

      {/* 3. Add Team Member Modal */}
      {showNewMemberModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-[#0c151d] border border-[#1a2e3f] rounded-3xl p-6 space-y-4 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">Add Team Member</h3>
              <button onClick={() => setShowNewMemberModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Full Name</label>
                <input type="text" placeholder="e.g. Sarah Connor" className="w-full bg-[#101c27] border border-[#1a2e3f] rounded-xl px-3 py-2 text-white" />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Corporate Email</label>
                <input type="email" placeholder="sarah@lexagency.com" className="w-full bg-[#101c27] border border-[#1a2e3f] rounded-xl px-3 py-2 text-white" />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Role / Permission</label>
                <select className="w-full bg-[#101c27] border border-[#1a2e3f] rounded-xl px-3 py-2.5 text-white">
                  <option>Financial Analyst</option>
                  <option>VP of Product</option>
                  <option>Accountant</option>
                </select>
              </div>

              <button 
                onClick={() => {
                  setTeamMembers(prev => [
                    ...prev,
                    {
                      id: `member-${Date.now()}`,
                      name: 'Sarah Connor',
                      email: 'sarah@lexagency.com',
                      role: 'Financial Analyst',
                      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
                    }
                  ]);
                  setShowNewMemberModal(false);
                }}
                className="w-full py-3 rounded-2xl bg-[#22c55e] text-slate-950 font-bold text-xs hover:bg-[#16a34a] transition mt-3"
              >
                Send Invite
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
