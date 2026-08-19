import React from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Sparkles, 
  Activity, 
  BookOpen, 
  Zap, 
  UserCheck, 
  RotateCcw,
  Sliders,
  DollarSign,
  Radio,
  Cpu,
  Layers
} from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  currency: 'INR' | 'USD';
  onCurrencyToggle: () => void;
  onOpenSimulation: () => void;
  onOpenKnowledgeHub: () => void;
  onResetDemo: () => void;
  pendingReviewCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  currency,
  onCurrencyToggle,
  onOpenSimulation,
  onOpenKnowledgeHub,
  onResetDemo,
  pendingReviewCount
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 text-slate-100 shadow-xl shadow-black/20">
      
      {/* Top micro-status subheader */}
      <div className="hidden md:flex items-center justify-between px-4 sm:px-6 lg:px-8 py-1 bg-slate-950/60 border-b border-slate-900 text-[11px] text-slate-400 font-mono">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-medium font-sans">ML Engine: Online</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400 font-sans">Latency: <strong className="text-slate-200">14.2ms</strong></span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center space-x-1 text-slate-400 font-sans">
            <Cpu className="w-3 h-3 text-cyan-400" />
            <span>Gemini 3.7 Flash Threat Reasoning</span>
          </div>
        </div>

        <div className="flex items-center space-x-4 font-sans">
          <span className="text-slate-400">
            Active Security Policy: <span className="text-cyan-400 font-medium">RBI Master Directive + PCI-DSS v4.0</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">
            Queue: <span className="text-amber-400 font-bold">{pendingReviewCount} Cases</span>
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3.5">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 shadow-md shadow-cyan-500/20 text-white font-bold border border-cyan-400/30">
              <ShieldCheck className="w-5 h-5 text-cyan-100" />
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-black tracking-tight text-white font-sans flex items-center">
                  TrustPay<span className="text-cyan-400 ml-0.5">AI</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950/90 text-cyan-300 border border-cyan-700/60 uppercase tracking-wider font-mono">
                  PRO v2.5
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Autonomous Digital Payment Fraud Defense & Forensics
              </p>
            </div>
          </div>

          {/* Role Navigation Segmented Control */}
          <div className="hidden lg:flex items-center p-1 bg-slate-900/90 rounded-xl border border-slate-800 shadow-inner">
            <button
              id="nav-role-analyst"
              onClick={() => onRoleChange('fraud_analyst')}
              className={`flex items-center space-x-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentRole === 'fraud_analyst'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20 border border-cyan-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Fraud Analyst HQ</span>
              {pendingReviewCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-rose-500 text-white text-[10px] font-extrabold rounded-full animate-pulse shadow-sm">
                  {pendingReviewCount}
                </span>
              )}
            </button>

            <button
              id="nav-role-admin"
              onClick={() => onRoleChange('admin')}
              className={`flex items-center space-x-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentRole === 'admin'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20 border border-indigo-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Rule Engine & Policy</span>
            </button>

            <button
              id="nav-role-customer"
              onClick={() => onRoleChange('customer')}
              className={`flex items-center space-x-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentRole === 'customer'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/20 border border-emerald-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Customer Portal</span>
            </button>
          </div>

          {/* Quick Actions & Live Simulator Trigger */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Currency Switcher */}
            <button
              id="btn-currency-toggle"
              onClick={onCurrencyToggle}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 transition active:scale-95"
              title="Toggle Currency (INR ₹ / USD $)"
            >
              <span className="text-cyan-400 font-mono">{currency === 'INR' ? '₹' : '$'}</span>
              <span className="font-mono text-[11px]">{currency}</span>
            </button>

            {/* RAG Knowledge Base */}
            <button
              id="btn-knowledge-rag"
              onClick={onOpenKnowledgeHub}
              className="hidden sm:flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 text-xs font-semibold border border-cyan-900/60 hover:border-cyan-700 transition active:scale-95 shadow-sm"
              title="Open RAG Fraud Knowledge Base & Policy Assistant"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>RAG Policy AI</span>
            </button>

            {/* Simulate Attack / Live Payment Button */}
            <button
              id="btn-simulate-transaction"
              onClick={onOpenSimulation}
              className="flex items-center space-x-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-orange-500/20 active:scale-95 transition border border-amber-300/30"
            >
              <Zap className="w-3.5 h-3.5 fill-slate-950" />
              <span className="tracking-tight">Simulate Fraud Attack</span>
            </button>

            {/* Reset Demo Data */}
            <button
              id="btn-reset-demo"
              onClick={onResetDemo}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition"
              title="Reset Demo Data"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Mobile Navigation Tabs */}
        <div className="lg:hidden flex items-center justify-around py-2 border-t border-slate-900">
          <button
            onClick={() => onRoleChange('fraud_analyst')}
            className={`text-xs px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 ${
              currentRole === 'fraud_analyst' ? 'bg-blue-600 text-white' : 'text-slate-400'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Analyst HQ</span>
            {pendingReviewCount > 0 && <span className="ml-1 px-1 bg-rose-500 rounded-full text-[9px]">{pendingReviewCount}</span>}
          </button>
          <button
            onClick={() => onRoleChange('admin')}
            className={`text-xs px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 ${
              currentRole === 'admin' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Admin & Rules</span>
          </button>
          <button
            onClick={() => onRoleChange('customer')}
            className={`text-xs px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 ${
              currentRole === 'customer' ? 'bg-emerald-600 text-white' : 'text-slate-400'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Customer Portal</span>
          </button>
        </div>

      </div>
    </header>
  );
};

