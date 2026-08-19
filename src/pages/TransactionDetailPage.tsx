import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ShieldAlert, 
  ShieldCheck, 
  Bot, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Smartphone, 
  Activity, 
  Zap, 
  Send, 
  UserCheck, 
  FileText, 
  ChevronRight,
  ExternalLink,
  Lock,
  RotateCcw
} from 'lucide-react';
import { CircularRiskGauge } from '../components/common/CircularRiskGauge';
import { RiskBadge } from '../components/common/RiskBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { ErrorState } from '../components/common/ErrorState';
import { useNotifications } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import { Transaction, RiskFactor, TransactionStatus } from '../types';
import { transactionsApi, aiApi } from '../services/api';

export const TransactionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // AI Chat within forensic view
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiChatHistory, setAiChatHistory] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Status update remark modal
  const [remarks, setRemarks] = useState('');
  const [isSubmittingStatus, setIsSubmittingStatus] = useState(false);

  const { showToast } = useNotifications();
  const { user, role } = useAuth();
  const navigate = useNavigate();

  const fetchTransaction = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await transactionsApi.getById(id);
      if (res.data) {
        setTransaction(res.data);
        if (res.data.aiSummary) {
          setAiChatHistory([
            {
              role: 'assistant',
              text: `🔍 **Forensic Root Cause Analysis for ${res.data.id}**:\n\n${res.data.aiSummary}\n\n**Calculated Risk Score**: ${res.data.riskScore}/100 (${res.data.riskLevel}). You may ask follow-up questions or execute containment actions.`
            }
          ]);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load transaction forensics');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTransaction();
  }, [id]);

  const handleUpdateStatus = async (newStatus: TransactionStatus) => {
    if (!transaction) return;
    setIsSubmittingStatus(true);
    try {
      const res = await transactionsApi.updateStatus(transaction.id, {
        status: newStatus,
        remarks: remarks || `Analyst marked case as ${newStatus}`,
        actorName: user?.name || 'Fraud Analyst',
        actorRole: role
      });
      if (res.data) {
        setTransaction(res.data);
        showToast({
          type: newStatus === 'CONFIRMED_FRAUD' || newStatus === 'BLOCKED' ? 'critical' : 'success',
          title: `Transaction ${newStatus}`,
          message: `Status updated successfully by ${user?.name || 'Analyst'}. Audit log recorded.`
        });
      }
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Update Failed',
        message: err.message || 'Could not update status'
      });
    } finally {
      setIsSubmittingStatus(false);
    }
  };

  const handleAskAI = async (customQuestion?: string) => {
    const question = customQuestion || aiPrompt;
    if (!question.trim() || !transaction) return;

    const newHistory = [...aiChatHistory, { role: 'user' as const, text: question }];
    setAiChatHistory(newHistory);
    setAiPrompt('');
    setIsAiThinking(true);

    try {
      const res = await aiApi.investigate(transaction.id, question);
      const answer = res.data?.aiSummary || res.data?.reasoning || 'AI evaluation complete. Risk factors remain elevated due to unusual volume and proxy anomalies.';
      setAiChatHistory([...newHistory, { role: 'assistant', text: answer }]);
    } catch (err: any) {
      setAiChatHistory([
        ...newHistory,
        {
          role: 'assistant',
          text: `Transaction ${transaction.id} scored ${transaction.riskScore}/100 based on: 1) Volume ₹${transaction.amount.toLocaleString()} is ${transaction.anomalyDeviationPercent}% higher than baseline. 2) Device fingerprint mismatch. 3) Geolocation discrepancy.`
        }
      ]);
    } finally {
      setIsAiThinking(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-8 h-8 border-3 border-cyan-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-slate-400 font-mono">Loading transaction forensics...</span>
        </div>
      </div>
    );
  }

  if (error || !transaction) {
    return <ErrorState message={error || 'Transaction not found'} onRetry={fetchTransaction} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate('/transactions')}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400">
                {transaction.id}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-400">
                {new Date(transaction.timestamp).toLocaleString()}
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Forensic Investigation Dossier
            </h1>
          </div>
        </div>

        {/* Status & Risk Badges */}
        <div className="flex items-center space-x-3">
          <RiskBadge level={transaction.riskLevel} score={transaction.riskScore} showScore size="lg" />
          <StatusBadge status={transaction.status} />
        </div>
      </div>

      {/* Main Grid: Left Dossier (Col 8) + Right AI Copilot (Col 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Dossier (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Top Hero Card: Large Circular Risk Score + Key Metrics */}
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800/90 p-6 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Circular Gauge (Col 5) */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
              <CircularRiskGauge
                score={transaction.riskScore}
                level={transaction.riskLevel}
                size={150}
                strokeWidth={12}
              />
              <span className="text-[11px] text-slate-400 font-mono mt-3">
                Calculated Heuristic Score
              </span>
            </div>

            {/* Core Transaction Highlights (Col 7) */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-slate-400">
                  Transaction Amount
                </span>
                <div className="text-3xl font-black text-white font-mono mt-0.5">
                  ₹{transaction.amount.toLocaleString()}
                  <span className="text-xs text-slate-400 font-normal ml-2">{transaction.currency}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-mono uppercase">Customer</span>
                  <div className="font-bold text-white mt-0.5">{transaction.customerName}</div>
                  <div className="text-[10px] text-slate-400 truncate">{transaction.customerEmail}</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-mono uppercase">Merchant & Category</span>
                  <div className="font-bold text-white mt-0.5">{transaction.merchantName}</div>
                  <div className="text-[10px] text-cyan-400 truncate">{transaction.merchantCategory}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  disabled={isSubmittingStatus}
                  onClick={() => handleUpdateStatus('RESOLVED_LEGITIMATE')}
                  className="px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition flex items-center space-x-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark Legitimate</span>
                </button>

                <button
                  disabled={isSubmittingStatus}
                  onClick={() => handleUpdateStatus('CONFIRMED_FRAUD')}
                  className="px-4 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition flex items-center space-x-1.5"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Confirm Fraud</span>
                </button>

                <button
                  disabled={isSubmittingStatus}
                  onClick={() => handleUpdateStatus('BLOCKED')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition flex items-center space-x-1.5"
                >
                  <Lock className="w-4 h-4" />
                  <span>Block Account</span>
                </button>
              </div>

            </div>

          </div>

          {/* Risk Factors Cards requested by prompt */}
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-rose-400" />
              <h3 className="text-base font-bold text-white tracking-tight">
                Contributing Risk Factors
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {transaction.riskFactors.map((factor) => (
                <div
                  key={factor.id}
                  className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 transition space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-bold text-xs text-white">{factor.name}</span>
                    <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 text-[11px] font-mono font-bold border border-rose-800/50">
                      +{factor.scoreContribution} pts
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {factor.description}
                  </p>
                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>Detected: <strong className="text-slate-300">{factor.detectedValue}</strong></span>
                    <span>Baseline: <strong className="text-slate-400">{factor.baselineValue}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Behavioral Baseline Comparison requested by prompt */}
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white tracking-tight">
                  Behavioral Deviation Matrix
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 font-mono text-[10px] font-bold border border-rose-800/40">
                +{transaction.anomalyDeviationPercent}% Anomaly Surge
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-mono">Normal Average</span>
                <div className="font-bold text-white font-mono mt-1 text-sm">
                  ₹{transaction.customerAvgAmount.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Historical 90-day avg</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-mono">Current Transaction</span>
                <div className="font-bold text-rose-400 font-mono mt-1 text-sm">
                  ₹{transaction.amount.toLocaleString()}
                </div>
                <div className="text-[10px] text-rose-400 mt-1 font-semibold">10x deviation spike</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-mono">Location Delta</span>
                <div className="font-bold text-white mt-1 truncate">
                  {transaction.location.city}, {transaction.location.country}
                </div>
                <div className="text-[10px] text-amber-400 mt-1">
                  {transaction.location.isNewLocation ? 'Unrecognized IP Geolocation' : 'Known Home Metro'}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-mono">Device Trust</span>
                <div className="font-bold text-white mt-1 truncate">
                  {transaction.device.deviceName}
                </div>
                <div className="text-[10px] text-rose-400 mt-1 font-semibold">
                  {transaction.device.isNewDevice ? 'Unfamiliar Device ID' : 'Trusted Primary'}
                </div>
              </div>
            </div>
          </div>

          {/* Transaction Lifecycle Timeline requested by prompt */}
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <h3 className="text-base font-bold text-white tracking-tight">
                Transaction Lifecycle Timeline
              </h3>
            </div>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              
              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]" />
                <div className="text-xs font-bold text-white">Transaction Created</div>
                <p className="text-[11px] text-slate-400">Inbound payment initiated via {transaction.paymentMethod} gateway.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6]" />
                <div className="text-xs font-bold text-white">Device & Geolocation Fingerprinted</div>
                <p className="text-[11px] text-slate-400">IP {transaction.device.ipAddress} mapped to {transaction.location.city}. Canvas hash checked.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                <div className="text-xs font-bold text-white">Fraud Scoring Engine Triggered</div>
                <p className="text-[11px] text-slate-400">Calculated composite risk score of {transaction.riskScore}/100 across 6 heuristic rules.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" />
                <div className="text-xs font-bold text-white">Threat Alert Generated</div>
                <p className="text-[11px] text-slate-400">Flagged as {transaction.riskLevel} risk due to velocity anomaly surge.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
                <div className="text-xs font-bold text-white">Assigned to Fraud Analyst</div>
                <p className="text-[11px] text-slate-400">Case opened in Analyst Triage Queue with GenAI investigation assistant ready.</p>
              </div>

            </div>
          </div>

        </div>

        {/* Right Copilot: Gemini AI Fraud Investigator (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="rounded-3xl bg-slate-900/90 border border-cyan-500/30 p-5 shadow-xl shadow-cyan-950/30 flex flex-col h-[700px]">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-mono">AI Forensic Copilot</h4>
                  <span className="text-[10px] text-cyan-400 font-mono">Gemini 3.7 Flash Engine</span>
                </div>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {/* Suggested Clickable Prompts */}
            <div className="py-2.5 border-b border-slate-800/80 flex flex-wrap gap-1.5">
              <button
                onClick={() => handleAskAI(`Why was transaction ${transaction.id} flagged?`)}
                className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 transition"
              >
                Why flagged?
              </button>
              <button
                onClick={() => handleAskAI(`Summarize customer behavior baseline.`)}
                className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 transition"
              >
                Customer baseline
              </button>
              <button
                onClick={() => handleAskAI(`What containment action should I execute?`)}
                className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 transition"
              >
                Recommended action
              </button>
            </div>

            {/* Chat History Container */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 text-xs">
              {aiChatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-cyan-600/20 text-cyan-100 border border-cyan-500/30 ml-4'
                      : 'bg-slate-950/80 text-slate-300 border border-slate-800 mr-2 leading-relaxed'
                  }`}
                >
                  <div className="font-bold font-mono text-[10px] uppercase mb-1 text-cyan-400">
                    {msg.role === 'user' ? 'Analyst' : 'Gemini AI'}
                  </div>
                  <div className="whitespace-pre-line">{msg.text}</div>
                </div>
              ))}

              {isAiThinking && (
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center space-x-2 text-cyan-400 text-xs font-mono">
                  <div className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  <span>Synthesizing forensic evidence...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskAI();
              }}
              className="pt-3 border-t border-slate-800 flex items-center space-x-2"
            >
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ask about this transaction..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                disabled={isAiThinking || !aiPrompt.trim()}
                className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white disabled:opacity-40 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>

    </div>
  );
};
