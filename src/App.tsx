import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { ValmaxDashboard } from './components/ValmaxDashboard';
import { OrbitCommandCenter } from './components/OrbitCommandCenter';
import { CyberCommandCenter } from './components/CyberCommandCenter';
import { StatsCards } from './components/StatsCards';
import { FraudAnalyticsCharts } from './components/FraudAnalyticsCharts';
import { TransactionTable } from './components/TransactionTable';
import { InvestigationDrawer } from './components/InvestigationDrawer';
import { SimulationModal } from './components/SimulationModal';
import { AdminRulesView } from './components/AdminRulesView';
import { CustomerPortalView } from './components/CustomerPortalView';
import { RAGKnowledgeModal } from './components/RAGKnowledgeModal';
import { 
  AuditLog, 
  FraudRule, 
  SystemStats, 
  Transaction, 
  UserProfile, 
  UserRole 
} from './types';
import { ShieldCheck, ShieldAlert, Sparkles, Activity, Bell, Zap, Radio, LayoutDashboard, BarChart3, ListFilter } from 'lucide-react';
import { formatExactCurrency } from './utils/formatters';

export default function App() {
  // State
  const [role, setRole] = useState<UserRole>('fraud_analyst');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [analystTab, setAnalystTab] = useState<'command_center' | 'case_queue' | 'deep_analytics'>('command_center');
  const [stats, setStats] = useState<SystemStats>({
    totalVolume: 24800000,
    totalTransactions: 12482,
    transactionsToday: 842,
    suspiciousTransactions: 347,
    confirmedFraud: 82,
    totalFraudPrevented: 3200000,
    avgRiskScore: 25,
    falsePositiveRate: 2.1,
    detectionAccuracy: 97.8,
    blockedAttemptsToday: 29
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [rules, setRules] = useState<FraudRule[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // Filter state for transactions
  const [filterRisk, setFilterRisk] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Drawers
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);
  const [isKnowledgeOpen, setIsKnowledgeOpen] = useState(false);
  const [liveToast, setLiveToast] = useState<{
    id: string;
    message: string;
    riskScore: number;
    riskLevel: string;
  } | null>(null);

  // Fetch initial data
  const loadData = useCallback(async () => {
    try {
      const [statsRes, txsRes, usersRes, rulesRes, logsRes] = await Promise.all([
        fetch('/api/v1/stats'),
        fetch('/api/v1/transactions'),
        fetch('/api/v1/users'),
        fetch('/api/v1/fraud-rules'),
        fetch('/api/v1/audit-logs')
      ]);

      const [statsData, txsData, usersData, rulesData, logsData] = await Promise.all([
        statsRes.json(),
        txsRes.json(),
        usersRes.json(),
        rulesRes.json(),
        logsRes.json()
      ]);

      setStats(statsData);
      setTransactions(txsData);
      setUsers(usersData);
      setRules(rulesData);
      setAuditLogs(logsData);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle Simulation
  const handleSimulateTransaction = async (payload: any) => {
    try {
      const res = await fetch('/api/v1/transactions/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const newTx: Transaction = await res.json();
      
      // Update local state
      setTransactions(prev => [newTx, ...prev]);
      
      // Trigger Live alert toast
      setLiveToast({
        id: newTx.id,
        message: `New transaction ${newTx.id} (₹${newTx.amount.toLocaleString()}) evaluated.`,
        riskScore: newTx.riskScore,
        riskLevel: newTx.riskLevel
      });

      setTimeout(() => {
        setLiveToast(null);
      }, 5500);

      // Refresh stats & logs
      fetch('/api/v1/stats').then(r => r.json()).then(setStats);
      fetch('/api/v1/audit-logs').then(r => r.json()).then(setAuditLogs);

      return newTx;
    } catch (e) {
      console.error('Simulation failed:', e);
    }
  };

  // Handle Transaction Status Update
  const handleUpdateStatus = async (id: string, status: string, remarks: string) => {
    try {
      const res = await fetch(`/api/v1/transactions/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          remarks,
          actorName: role === 'admin' ? 'Chief Risk Officer' : 'Ananya Verma (Analyst)',
          actorRole: role
        })
      });
      const updatedTx: Transaction = await res.json();

      setTransactions(prev => prev.map(t => t.id === id ? updatedTx : t));
      if (selectedTransaction?.id === id) {
        setSelectedTransaction(updatedTx);
      }

      // Refresh stats & logs
      fetch('/api/v1/stats').then(r => r.json()).then(setStats);
      fetch('/api/v1/audit-logs').then(r => r.json()).then(setAuditLogs);
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  // Handle Add Note
  const handleAddNote = async (id: string, message: string) => {
    try {
      await fetch(`/api/v1/transactions/${id}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          analystName: role === 'admin' ? 'Chief Risk Officer' : 'Ananya Verma (Analyst)'
        })
      });
      // Refresh transaction
      const res = await fetch(`/api/v1/transactions/${id}`);
      const refreshed: Transaction = await res.json();
      setTransactions(prev => prev.map(t => t.id === id ? refreshed : t));
      if (selectedTransaction?.id === id) {
        setSelectedTransaction(refreshed);
      }
    } catch (err) {
      console.error('Failed to add note:', err);
    }
  };

  // Handle Rule Toggle
  const handleToggleRule = async (id: string, isEnabled: boolean) => {
    try {
      const res = await fetch(`/api/v1/fraud-rules/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isEnabled })
      });
      const updatedRule: FraudRule = await res.json();
      setRules(prev => prev.map(r => r.id === id ? updatedRule : r));
      fetch('/api/v1/audit-logs').then(r => r.json()).then(setAuditLogs);
    } catch (err) {
      console.error('Failed to toggle rule:', err);
    }
  };

  // Handle Create Rule
  const handleCreateRule = async (rule: Partial<FraudRule>) => {
    try {
      const res = await fetch('/api/v1/fraud-rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rule)
      });
      const newRule: FraudRule = await res.json();
      setRules(prev => [newRule, ...prev]);
      fetch('/api/v1/audit-logs').then(r => r.json()).then(setAuditLogs);
    } catch (err) {
      console.error('Failed to create rule:', err);
    }
  };

  // Handle Delete Rule
  const handleDeleteRule = async (id: string) => {
    try {
      await fetch(`/api/v1/fraud-rules/${id}`, { method: 'DELETE' });
      setRules(prev => prev.filter(r => r.id !== id));
      fetch('/api/v1/audit-logs').then(r => r.json()).then(setAuditLogs);
    } catch (err) {
      console.error('Failed to delete rule:', err);
    }
  };

  // Reset Demo Data
  const handleResetDemo = async () => {
    if (window.confirm('Reset all demo transactions, statistics, and rules to default state?')) {
      await fetch('/api/v1/demo/seed', { method: 'POST' });
      await loadData();
      setSelectedTransaction(null);
    }
  };

  // Filtered transactions for analyst view
  const filteredTxs = transactions.filter(t => {
    if (filterRisk !== 'ALL' && t.riskLevel !== filterRisk) return false;
    if (filterStatus !== 'ALL' && t.status !== filterStatus) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match = t.id.toLowerCase().includes(q) ||
                    t.customerName.toLowerCase().includes(q) ||
                    t.merchantName.toLowerCase().includes(q) ||
                    t.location.city.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const pendingReviewCount = transactions.filter(t => t.status === 'FLAGGED' || t.status === 'UNDER_REVIEW').length;
  const activeCustomer = users.find(u => u.role === 'customer') || users[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        currentRole={role}
        onRoleChange={setRole}
        currency={currency}
        onCurrencyToggle={() => setCurrency(c => c === 'INR' ? 'USD' : 'INR')}
        onOpenSimulation={() => setIsSimulationOpen(true)}
        onOpenKnowledgeHub={() => setIsKnowledgeOpen(true)}
        onResetDemo={handleResetDemo}
        pendingReviewCount={pendingReviewCount}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Role: Fraud Analyst View (Default HQ) */}
        {role === 'fraud_analyst' && (
          <div className="space-y-6">
            
            {/* Analyst Sub-View Navigation Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-2 bg-slate-900/80 rounded-2xl border border-slate-800 backdrop-blur-md">
              <div className="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto">
                <button
                  id="tab-command-center"
                  onClick={() => setAnalystTab('command_center')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    analystTab === 'command_center'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-cyan-200 animate-pulse" />
                  <span>Cyber SOC Monitor (Image View)</span>
                </button>

                <button
                  id="tab-case-queue"
                  onClick={() => setAnalystTab('case_queue')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    analystTab === 'case_queue'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <ListFilter className="w-3.5 h-3.5" />
                  <span>Case Queue & Triage</span>
                  {pendingReviewCount > 0 && (
                    <span className="px-1.5 py-0.2 bg-rose-500 text-white text-[10px] font-black rounded-full">
                      {pendingReviewCount}
                    </span>
                  )}
                </button>

                <button
                  id="tab-deep-analytics"
                  onClick={() => setAnalystTab('deep_analytics')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    analystTab === 'deep_analytics'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Risk Vector Analytics</span>
                </button>
              </div>

              <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono self-end sm:self-center">
                <span className="hidden md:inline">Autonomous Pipeline:</span>
                <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-bold text-[11px]">
                  ACTIVE INGESTION
                </span>
              </div>
            </div>

            {/* TAB 1: VALMAX BANK DASHBOARD (Matches exact uploaded UI image!) */}
            {analystTab === 'command_center' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <ValmaxDashboard />
              </div>
            )}

            {/* TAB 2: CASE QUEUE & TRIAGE TABLE */}
            {analystTab === 'case_queue' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <StatsCards stats={stats} currency={currency} />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-cyan-400" />
                      <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                        Live Transaction Threat Feed & Case Triage
                      </h2>
                    </div>
                    <span className="text-xs text-slate-400">
                      Click any transaction row to open AI forensic investigation
                    </span>
                  </div>

                  <TransactionTable
                    transactions={filteredTxs}
                    selectedTransactionId={selectedTransaction?.id}
                    onSelectTransaction={setSelectedTransaction}
                    currency={currency}
                    filterRisk={filterRisk}
                    onFilterRiskChange={setFilterRisk}
                    filterStatus={filterStatus}
                    onFilterStatusChange={setFilterStatus}
                    searchQuery={searchQuery}
                    onSearchQueryChange={setSearchQuery}
                  />
                </div>
              </div>
            )}

            {/* TAB 3: DEEP ANALYTICS CHARTS */}
            {analystTab === 'deep_analytics' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <StatsCards stats={stats} currency={currency} />
                <FraudAnalyticsCharts transactions={transactions} />
              </div>
            )}

          </div>
        )}

        {/* Role: Admin & Rule Engine View */}
        {role === 'admin' && (
          <AdminRulesView
            rules={rules}
            auditLogs={auditLogs}
            onToggleRule={handleToggleRule}
            onCreateRule={handleCreateRule}
            onDeleteRule={handleDeleteRule}
          />
        )}

        {/* Role: Customer Portal View */}
        {role === 'customer' && activeCustomer && (
          <CustomerPortalView
            user={activeCustomer}
            transactions={transactions}
            onMakePayment={handleSimulateTransaction}
            currency={currency}
          />
        )}

      </main>

      {/* Selected Transaction Deep-Dive Forensic Drawer */}
      <InvestigationDrawer
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        onUpdateStatus={handleUpdateStatus}
        onAddNote={handleAddNote}
        currency={currency}
      />

      {/* Live Transaction Simulator Modal */}
      <SimulationModal
        isOpen={isSimulationOpen}
        onClose={() => setIsSimulationOpen(false)}
        users={users}
        onSimulate={handleSimulateTransaction}
        currency={currency}
      />

      {/* RAG Knowledge Base & Policy Assistant Modal */}
      <RAGKnowledgeModal
        isOpen={isKnowledgeOpen}
        onClose={() => setIsKnowledgeOpen(false)}
      />

      {/* Floating Live Notification Toast */}
      {liveToast && (
        <div 
          onClick={() => {
            const tx = transactions.find(t => t.id === liveToast.id);
            if (tx) setSelectedTransaction(tx);
            setLiveToast(null);
          }}
          className={`fixed bottom-5 right-5 z-40 p-4 rounded-xl shadow-2xl border cursor-pointer transition-all duration-300 max-w-sm flex items-center space-x-3 ${
            liveToast.riskLevel === 'CRITICAL' || liveToast.riskLevel === 'HIGH'
              ? 'bg-slate-900 border-rose-500/80 text-white animate-bounce'
              : 'bg-slate-900 border-emerald-500/80 text-white'
          }`}
        >
          <div className={`p-2 rounded-lg ${
            liveToast.riskLevel === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'
          }`}>
            {liveToast.riskLevel === 'CRITICAL' ? <ShieldAlert className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
          </div>
          <div className="flex-1 text-xs">
            <div className="font-bold flex items-center justify-between">
              <span>{liveToast.id} Evaluated</span>
              <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                liveToast.riskLevel === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
              }`}>
                Score: {liveToast.riskScore}/100
              </span>
            </div>
            <p className="text-slate-300 text-[11px] mt-0.5">{liveToast.message}</p>
            <span className="text-[10px] text-cyan-400 font-semibold mt-1 inline-block">
              Click to inspect forensics →
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
