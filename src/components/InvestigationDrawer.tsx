import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldAlert, 
  ShieldCheck, 
  Bot, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  XCircle, 
  Lock, 
  KeyRound, 
  Smartphone, 
  MapPin, 
  Clock, 
  FileText, 
  AlertOctagon, 
  ArrowRight,
  RefreshCw,
  ExternalLink,
  Shield,
  Activity,
  Cpu,
  Fingerprint,
  Download,
  AlertTriangle
} from 'lucide-react';
import { Transaction } from '../types';
import { formatExactCurrency, getRiskColor, getStatusBadge } from '../utils/formatters';

interface InvestigationDrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
  onUpdateStatus: (id: string, status: string, remarks: string) => Promise<void>;
  onAddNote: (id: string, message: string) => Promise<void>;
  currency: 'INR' | 'USD';
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  recommendedAction?: string;
}

export const InvestigationDrawer: React.FC<InvestigationDrawerProps> = ({
  transaction,
  onClose,
  onUpdateStatus,
  onAddNote,
  currency
}) => {
  const [activeTab, setActiveTab] = useState<'forensics' | 'ai_assistant' | 'notes'>('forensics');
  const [remarks, setRemarks] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isAILoading, setIsAILoading] = useState(false);

  // Sync initial AI greeting message when transaction changes
  useEffect(() => {
    if (transaction) {
      setChatMessages([
        {
          id: `init-${transaction.id}`,
          sender: 'ai',
          text: `Hello Analyst. I've conducted a multi-vector neural risk assessment for **${transaction.id}** (Risk Score: **${transaction.riskScore}/100**). ${transaction.aiSummary || 'How would you like to investigate this transaction?'}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          recommendedAction: transaction.riskScore >= 80 ? 'FREEZE_AND_CONTACT' : transaction.riskScore >= 50 ? 'REQUIRE_STEP_UP_2FA' : 'APPROVE'
        }
      ]);
      setRemarks('');
      setActiveTab('forensics');
    }
  }, [transaction?.id]);

  if (!transaction) return null;

  const riskStyles = getRiskColor(transaction.riskLevel);
  const statusBadge = getStatusBadge(transaction.status);

  // Send query to AI Investigation Endpoint
  const handleSendQuery = async (queryText?: string) => {
    const textToSend = queryText || chatInput;
    if (!textToSend.trim() || isAILoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    if (!queryText) setChatInput('');
    setIsAILoading(true);

    try {
      const res = await fetch('/api/v1/ai/investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionId: transaction.id,
          question: textToSend
        })
      });
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.text || 'Analysis complete.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedAction: data.recommendedAction
      };
      setChatMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      setChatMessages(prev => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: 'Encountered an issue communicating with the AI Forensic engine. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsAILoading(false);
    }
  };

  const handleStatusAction = async (status: string) => {
    setIsUpdating(true);
    await onUpdateStatus(transaction.id, status, remarks);
    setIsUpdating(false);
    setRemarks('');
  };

  const handleAddNoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!remarks.trim()) return;
    setIsUpdating(true);
    await onAddNote(transaction.id, remarks);
    setIsUpdating(false);
    setRemarks('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-md flex justify-end">
      <div 
        className="w-full max-w-2xl bg-slate-950 border-l border-slate-800 h-full flex flex-col shadow-2xl text-slate-100 animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/90 sticky top-0 z-10">
          <div className="flex items-center space-x-3.5">
            <div className={`p-3 rounded-xl ${riskStyles.bg} ${riskStyles.text} border ${riskStyles.border} shadow-md`}>
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-black text-white tracking-tight font-mono">{transaction.id}</h2>
                <span className={`px-2.5 py-0.5 rounded text-[11px] font-black font-mono tracking-wider ${riskStyles.badge}`}>
                  {transaction.riskLevel} ({transaction.riskScore}/100)
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusBadge.className}`}>
                  {statusBadge.label}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Customer: <strong className="text-slate-200">{transaction.customerName}</strong> • {formatExactCurrency(transaction.amount, currency)} to <strong className="text-cyan-300">{transaction.merchantName}</strong>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Segment */}
        <div className="flex border-b border-slate-800 bg-slate-950 px-4 text-xs font-bold font-sans">
          <button
            onClick={() => setActiveTab('forensics')}
            className={`py-3.5 px-4 border-b-2 transition flex items-center space-x-2 ${
              activeTab === 'forensics'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Forensics & Vectors</span>
          </button>

          <button
            onClick={() => setActiveTab('ai_assistant')}
            className={`py-3.5 px-4 border-b-2 transition flex items-center space-x-2 ${
              activeTab === 'ai_assistant'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <Bot className="w-3.5 h-3.5 text-cyan-400" />
            <span>Gemini AI Copilot</span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`py-3.5 px-4 border-b-2 transition flex items-center space-x-2 ${
              activeTab === 'notes'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Case Notes ({transaction.investigationNotes.length})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {activeTab === 'forensics' && (
            <>
              {/* AI Risk Summary Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 border border-cyan-900/50 shadow-lg relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2 text-xs font-black text-cyan-400 uppercase tracking-wider font-sans">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span>AI Autonomous Reasoning</span>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800/60">
                    Gemini 3.7 Flash
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {transaction.aiSummary || `Transaction evaluated at Risk Score ${transaction.riskScore}/100. High deviation observed with unrecognized device fingerprint and rapid geographic velocity jump.`}
                </p>
              </div>

              {/* Detected Risk Factors */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                    Detected Threat Vectors ({transaction.riskFactors.length})
                  </h3>
                  <span className="text-[10px] text-slate-500 font-mono">Additive Risk Scoring</span>
                </div>
                
                {transaction.riskFactors.length === 0 ? (
                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 text-xs text-emerald-300 flex items-center space-x-2.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span>No malicious risk vectors detected. Transaction aligns with historical behavioral patterns.</span>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {transaction.riskFactors.map((rf) => (
                      <div 
                        key={rf.id}
                        className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-2 hover:border-slate-700 transition"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 font-bold text-white">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                            <span>{rf.name}</span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-md bg-rose-950 text-rose-300 font-mono text-[11px] font-black border border-rose-800/60">
                            +{rf.scoreContribution} pts
                          </span>
                        </div>
                        <p className="text-slate-300 text-[11px] leading-relaxed">{rf.description}</p>
                        <div className="flex items-center space-x-6 text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                          <div>Observed: <strong className="text-slate-100">{rf.detectedValue}</strong></div>
                          <div>Baseline: <strong className="text-slate-100">{rf.baselineValue}</strong></div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Hardware & Geolocation Telemetry */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono mb-3">
                  Hardware & Geolocation Forensics
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Device Telemetry */}
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 font-bold text-[11px]">
                      <span className="flex items-center space-x-1.5 text-cyan-400">
                        <Smartphone className="w-4 h-4" />
                        <span>Client Hardware</span>
                      </span>
                      {transaction.device.isNewDevice && (
                        <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded font-black font-mono text-[9px] border border-amber-500/40">
                          UNTRUSTED
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-white text-sm">{transaction.device.deviceName}</div>
                    <div className="text-[11px] text-slate-400">
                      OS: <strong className="text-slate-200">{transaction.device.os}</strong> • Browser: <strong className="text-slate-200">{transaction.device.browser}</strong>
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 truncate pt-1 border-t border-slate-800">
                      IP: <strong className="text-cyan-300">{transaction.device.ipAddress}</strong> {transaction.device.isVpnOrProxy ? '🚨 VPN / Proxy' : ''}
                    </div>
                  </div>

                  {/* Geolocation Telemetry */}
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-400 font-bold text-[11px]">
                      <span className="flex items-center space-x-1.5 text-rose-400">
                        <MapPin className="w-4 h-4" />
                        <span>Geographic Origin</span>
                      </span>
                      {transaction.location.isNewLocation && (
                        <span className="px-2 py-0.5 bg-rose-500/20 text-rose-300 rounded font-black font-mono text-[9px] border border-rose-500/40">
                          GEO ANOMALY
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-white text-sm">{transaction.location.city}, {transaction.location.country}</div>
                    {transaction.location.speedKmPerHour ? (
                      <div className="text-[11px] text-rose-400 font-extrabold font-mono">
                        Speed: {Math.round(transaction.location.speedKmPerHour).toLocaleString()} km/h (Impossible travel)
                      </div>
                    ) : (
                      <div className="text-[11px] text-slate-400">Normal residential perimeter</div>
                    )}
                    <div className="text-[10px] font-mono text-slate-400 truncate pt-1 border-t border-slate-800">
                      Delta: <strong className="text-slate-200">{Math.round(transaction.location.distanceKmFromLastTx || 0)} km</strong> from last session
                    </div>
                  </div>

                </div>
              </div>

              {/* Velocity & Auth History */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono mb-3">
                  Velocity & Session Metrics
                </h3>
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="text-xl font-black text-white font-mono">
                      {transaction.velocityMetrics.txCountLast10Min}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Txs (Last 10 Min)</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="text-xl font-black text-amber-400 font-mono">
                      {transaction.velocityMetrics.failedAuthAttemptsBeforeTx}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Failed PIN / 2FA</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                    <div className="text-xl font-black text-rose-400 font-mono">
                      +{transaction.anomalyDeviationPercent}%
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Amount Anomaly</div>
                  </div>
                </div>
              </div>

            </>
          )}

          {activeTab === 'ai_assistant' && (
            <div className="flex flex-col h-full space-y-4">
              
              {/* Preset Inquiry Pills */}
              <div className="space-y-2">
                <span className="text-[11px] text-slate-400 font-bold font-mono uppercase tracking-wider">Suggested Forensic Inquiries:</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    `Why was ${transaction.id} flagged?`,
                    'Is this an Account Takeover (ATO)?',
                    'Analyze device fingerprint & VPN anomalies',
                    'What is the recommended mitigation action?'
                  ].map((pill, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendQuery(pill)}
                      disabled={isAILoading}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 text-[11px] font-semibold transition border border-cyan-900/50 text-left active:scale-95"
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Thread */}
              <div className="space-y-3.5 pt-2">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[92%] p-4 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-br-none shadow-md'
                          : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none shadow-xl'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1.5 text-[10px] opacity-80 font-mono">
                        {msg.sender === 'ai' ? (
                          <>
                            <Bot className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="font-bold text-cyan-300">TrustPay AI Threat Intelligence</span>
                          </>
                        ) : (
                          <span className="font-bold text-cyan-100">Investigator</span>
                        )}
                        <span>• {msg.timestamp}</span>
                      </div>
                      
                      <div className="whitespace-pre-wrap font-sans text-xs">
                        {msg.text}
                      </div>

                      {msg.recommendedAction && (
                        <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono">
                          <span className="text-slate-400">Mitigation Strategy:</span>
                          <span className="font-black text-amber-400 px-2 py-0.5 bg-amber-950/80 rounded border border-amber-800/60">
                            {msg.recommendedAction.replace(/_/g, ' ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isAILoading && (
                  <div className="flex items-center space-x-2.5 text-xs text-cyan-400 p-3.5 bg-slate-900 rounded-2xl border border-cyan-900/60 animate-pulse">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Gemini 3.7 Flash generating multi-vector forensic deduction...</span>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="pt-2 sticky bottom-0 bg-slate-950">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendQuery();
                  }}
                  className="flex items-center space-x-2"
                >
                  <input
                    type="text"
                    placeholder="Ask any question regarding risk score, IP, device, velocity..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    disabled={isAILoading}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  />
                  <button
                    type="submit"
                    disabled={isAILoading || !chatInput.trim()}
                    className="p-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:opacity-50 text-white rounded-xl transition shadow-md shadow-cyan-500/20 active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-4">
              {/* Add Note Form */}
              <form onSubmit={handleAddNoteSubmit} className="space-y-2.5">
                <label className="text-xs font-bold text-slate-300 font-mono">Record Case Remark / Audit Entry</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Contacted customer. Customer confirmed active session in London with family; 2FA verified. Whitelisted device."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  disabled={isUpdating || !remarks.trim()}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold disabled:opacity-50 transition active:scale-95 shadow-md"
                >
                  Commit Case Note
                </button>
              </form>

              {/* Notes Timeline */}
              <div className="space-y-3 pt-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Audit Log & Analyst Notes</h4>
                {transaction.investigationNotes.length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-3 bg-slate-900 rounded-xl border border-slate-800">
                    No notes recorded yet for this transaction.
                  </p>
                ) : (
                  transaction.investigationNotes.map((note) => (
                    <div key={note.id} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1.5">
                      <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
                        <strong className="text-cyan-300">{note.analystName}</strong>
                        <span>{new Date(note.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-200 font-sans">{note.message}</p>
                      {note.actionTaken && (
                        <div className="text-[10px] text-amber-400 font-bold font-mono">
                          Action: {note.actionTaken}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions (Resolution & Intervention) */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950 sticky bottom-0 z-10 space-y-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs font-black text-slate-300 font-mono uppercase tracking-wider">Execute Case Verdict:</span>
            
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              
              {/* Mark Legitimate */}
              <button
                id="btn-resolve-legitimate"
                onClick={() => handleStatusAction('RESOLVED_LEGITIMATE')}
                disabled={isUpdating}
                className="flex-1 sm:flex-initial flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition shadow-md shadow-emerald-600/20 active:scale-95"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Legitimate</span>
              </button>

              {/* Require Step-up 2FA */}
              <button
                id="btn-require-2fa"
                onClick={() => handleStatusAction('UNDER_REVIEW')}
                disabled={isUpdating}
                className="flex-1 sm:flex-initial flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-extrabold transition shadow-md shadow-amber-600/20 active:scale-95"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Step-Up 2FA</span>
              </button>

              {/* Confirm Fraud & Freeze */}
              <button
                id="btn-confirm-fraud"
                onClick={() => handleStatusAction('CONFIRMED_FRAUD')}
                disabled={isUpdating}
                className="flex-1 sm:flex-initial flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition shadow-md shadow-rose-600/20 active:scale-95"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Confirm Fraud & Freeze</span>
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

