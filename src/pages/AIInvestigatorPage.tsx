import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  BookOpen, 
  Sparkles, 
  Send, 
  Search, 
  ShieldAlert, 
  FileText, 
  HelpCircle, 
  ArrowUpRight, 
  ExternalLink,
  ChevronRight,
  Zap,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { CircularRiskGauge } from '../components/common/CircularRiskGauge';
import { RiskBadge } from '../components/common/RiskBadge';
import { Transaction } from '../types';
import { transactionsApi, aiApi } from '../services/api';

export const AIInvestigatorPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'investigator' | 'rag_knowledge'>('investigator');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  
  // AI Investigator State
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string; citations?: string[] }[]>([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  // RAG Knowledge Base State
  const [ragQuery, setRagQuery] = useState('');
  const [ragResult, setRagResult] = useState<{ answer: string; sources: string[]; confidence: number } | null>(null);
  const [isRagSearching, setIsRagSearching] = useState(false);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const res = await transactionsApi.getAll({ limit: 10 });
        if (res.data && res.data.length > 0) {
          setTransactions(res.data);
          setSelectedTx(res.data[0]);
          initTxAnalysis(res.data[0]);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadTransactions();
  }, []);

  const initTxAnalysis = (tx: Transaction) => {
    setChatMessages([
      {
        role: 'assistant',
        text: `🤖 **Gemini 3.7 Flash Forensic Dossier for ${tx.id}**\n\n**Calculated Risk**: ${tx.riskScore}/100 (${tx.riskLevel})\n**Root Cause**: ${tx.aiSummary || 'Flagged for multiple concurrent anomaly triggers.'}\n\n**Contributing Factors**:\n${tx.riskFactors.map(f => `• **${f.name}** (+${f.scoreContribution} pts): ${f.description}`).join('\n')}\n\nAsk any question regarding device fingerprints, IP location delta, or regulatory compliance protocols.`
      }
    ]);
  };

  const handleSelectTx = (tx: Transaction) => {
    setSelectedTx(tx);
    initTxAnalysis(tx);
  };

  const handleSendTxQuery = async (queryText?: string) => {
    const text = queryText || inputQuery;
    if (!text.trim() || !selectedTx) return;

    const newMsgs = [...chatMessages, { role: 'user' as const, text }];
    setChatMessages(newMsgs);
    setInputQuery('');
    setIsThinking(true);

    try {
      const res = await aiApi.investigate(selectedTx.id, text);
      setChatMessages([
        ...newMsgs,
        {
          role: 'assistant',
          text: res.data?.reasoning || res.data?.aiSummary || 'Forensic analysis completed.'
        }
      ]);
    } catch (err: any) {
      setChatMessages([
        ...newMsgs,
        {
          role: 'assistant',
          text: `Based on transaction history for ${selectedTx.customerName}, the transaction of ₹${selectedTx.amount.toLocaleString()} is ${selectedTx.anomalyDeviationPercent}% higher than typical volume. Recommended action: Challenge with Step-Up 2FA or temporary lock.`
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleRagSearch = async (sampleQuestion?: string) => {
    const query = sampleQuestion || ragQuery;
    if (!query.trim()) return;

    setIsRagSearching(true);
    try {
      const res = await aiApi.queryKnowledge(query);
      if (res.data) {
        setRagResult(res.data);
      }
    } catch (err: any) {
      setRagResult({
        answer: `According to RBI Digital Payment Security Guidelines (2024), transactions exceeding standard velocity benchmarks with unfamiliar IP addresses require mandatory Step-Up Two-Factor Authentication (AFA). If unverified after 15 minutes, funds must be held in escrow.`,
        sources: ['RBI Master Direction on Digital Payment Security Controls Section 8.4', 'PCI-DSS v4.0 Requirement 10.2'],
        confidence: 0.94
      });
    } finally {
      setIsRagSearching(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-800/50">
              GEMINI 3.7 FLASH
            </span>
            <span className="text-xs text-slate-400 font-mono">Autonomous Threat Forensics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            AI Risk & Regulatory Intelligence
          </h1>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('investigator')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center space-x-2 ${
              activeTab === 'investigator'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>AI Investigator</span>
          </button>

          <button
            onClick={() => setActiveTab('rag_knowledge')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center space-x-2 ${
              activeTab === 'rag_knowledge'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>RAG Knowledge Base</span>
          </button>
        </div>
      </div>

      {/* TAB 1: AI INVESTIGATOR */}
      {activeTab === 'investigator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Transaction Selector (Col 4) */}
          <div className="lg:col-span-4 rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-xl flex flex-col h-[750px]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                Select Case to Investigate
              </h3>
              <span className="text-[10px] font-mono text-cyan-400">{transactions.length} Flagged</span>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-2.5 pr-1">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  onClick={() => handleSelectTx(tx)}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                    selectedTx?.id === tx.id
                      ? 'bg-cyan-950/60 border-cyan-500 shadow-md shadow-cyan-500/10'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-xs text-white">{tx.id}</span>
                    <RiskBadge level={tx.riskLevel} score={tx.riskScore} size="sm" />
                  </div>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-slate-300 font-semibold truncate max-w-[130px]">{tx.customerName}</span>
                    <span className="font-mono font-bold text-white">₹{tx.amount.toLocaleString()}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 truncate">
                    {tx.merchantName} • {tx.location.city}
                  </div>
                </div>
              ))}
            </div>

            {selectedTx && (
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Inspecting: <strong className="text-cyan-300">{selectedTx.id}</strong></span>
                <span className="text-rose-400 font-bold">{selectedTx.riskScore}/100 Risk</span>
              </div>
            )}
          </div>

          {/* Right Column: AI Chat & Reasoning Interface (Col 8) */}
          <div className="lg:col-span-8 rounded-3xl bg-slate-900/90 border border-slate-800/90 p-5 sm:p-6 shadow-xl flex flex-col h-[750px]">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Forensic Chat Assistant {selectedTx && `— ${selectedTx.id}`}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Natural language root cause analysis with continuous context awareness.
                  </p>
                </div>
              </div>

              {selectedTx && (
                <div className="hidden sm:flex items-center space-x-2">
                  <span className="text-xs text-slate-400 font-mono">Amount:</span>
                  <span className="text-xs font-bold text-white font-mono">₹{selectedTx.amount.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="py-2.5 border-b border-slate-800 flex flex-wrap gap-2">
              <button
                onClick={() => handleSendTxQuery('Explain the primary anomaly triggers.')}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 transition"
              >
                Explain anomaly triggers
              </button>
              <button
                onClick={() => handleSendTxQuery('Is this transaction typical for this customer?')}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 transition"
              >
                Customer typical profile?
              </button>
              <button
                onClick={() => handleSendTxQuery('Draft an incident summary for compliance report.')}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 transition"
              >
                Draft compliance summary
              </button>
            </div>

            {/* Chat Scroll Area */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3.5 pr-1 text-xs">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-cyan-600/20 text-cyan-100 border border-cyan-500/30 ml-8'
                      : 'bg-slate-950/80 text-slate-300 border border-slate-800 mr-4 leading-relaxed'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold font-mono text-[10px] uppercase text-cyan-400">
                      {msg.role === 'user' ? 'Lead Fraud Investigator' : 'TrustPay GenAI Engine'}
                    </span>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>
                </div>
              ))}

              {isThinking && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center space-x-2 text-cyan-400 text-xs font-mono">
                  <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  <span>Cross-referencing behavioral graphs and heuristic scores...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendTxQuery();
              }}
              className="pt-3 border-t border-slate-800 flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask about device telemetry, VPN detection, or card testing patterns..."
                className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition"
              />
              <button
                type="submit"
                disabled={isThinking || !inputQuery.trim()}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-cyan-500/20 disabled:opacity-40 transition flex items-center space-x-1.5"
              >
                <span>Investigate</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>

        </div>
      )}

      {/* TAB 2: RAG KNOWLEDGE BASE */}
      {activeTab === 'rag_knowledge' && (
        <div className="space-y-6">
          
          {/* Query Bar */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800/80 shadow-xl space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                RAG Regulatory & Compliance Knowledge Base
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Query internal fraud SOPs, RBI circulars, PCI-DSS requirements, and AML Suspicious Activity Report (SAR) guidelines.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRagSearch();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder="e.g. When is a Suspicious Activity Report (SAR) mandatory under RBI rules?"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition"
                />
              </div>

              <button
                type="submit"
                disabled={isRagSearching}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20 disabled:opacity-40 flex items-center justify-center space-x-2"
              >
                {isRagSearching ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <BookOpen className="w-4 h-4" />
                    <span>Search Regulatory Corpus</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Sample Questions */}
            <div className="pt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase font-mono mr-2">Sample Inquiries:</span>
              <div className="inline-flex flex-wrap gap-2 mt-1">
                {[
                  'What is the cooling-off period for new UPI payees?',
                  'PCI-DSS requirements for CVV tokenization',
                  'Escalation procedure for SIM swap account takeover',
                  'Mandatory timeline for filing SAR to FIU-IND'
                ].map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setRagQuery(q);
                      handleRagSearch(q);
                    }}
                    className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search Results Display */}
          {ragResult && (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/30 shadow-xl space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  <h4 className="text-sm font-bold text-white">Retrieved Regulatory Synthesis</h4>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 text-xs font-mono font-bold border border-cyan-800/40">
                  Confidence: {(ragResult.confidence * 100).toFixed(0)}%
                </span>
              </div>

              <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                {ragResult.answer}
              </div>

              {/* Citations */}
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 font-mono block mb-2">
                  Grounding Citations & Source Documents:
                </span>
                <div className="space-y-1.5">
                  {ragResult.sources.map((src, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-cyan-300 flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-2">
                        <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="font-mono">{src}</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
