import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight, DollarSign, Building2, User, Send, Zap } from 'lucide-react';

interface CreatePayoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payout: {
    recipient: string;
    company: string;
    amount: number;
    rail: 'ACH Transfer' | 'Wire' | 'SEPA Instant' | 'Local RTP';
    purpose: string;
  }) => void;
}

export const CreatePayoutModal: React.FC<CreatePayoutModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [recipient, setRecipient] = useState('');
  const [company, setCompany] = useState('');
  const [amount, setAmount] = useState('12500');
  const [rail, setRail] = useState<'ACH Transfer' | 'Wire' | 'SEPA Instant' | 'Local RTP'>('ACH Transfer');
  const [purpose, setPurpose] = useState('Vendor Invoice #ORB-9824');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !amount) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      onSubmit({
        recipient,
        company: company || recipient,
        amount: parseFloat(amount),
        rail,
        purpose
      });
      setTimeout(() => {
        setIsSuccess(false);
        setRecipient('');
        setCompany('');
        onClose();
      }, 1200);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0c141f] border border-[#1e2f44] rounded-2xl shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#182637] bg-[#0e1824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Create Payout</h2>
              <p className="text-xs text-slate-400">Instant routing via OrbitPayout Smart Shield</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#182637] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-semibold text-white">Payout Dispatched</h3>
            <p className="text-xs text-slate-400">
              Dispatched <span className="text-emerald-400 font-medium">${parseFloat(amount).toLocaleString()}</span> to{' '}
              <span className="text-white font-medium">{recipient || company}</span> via {rail}.
            </p>
            <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-emerald-950/60 text-emerald-300 text-xs border border-emerald-800/40 font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Fraud Shield Auto-Approved</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Recipient & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Recipient Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full bg-[#111c2a] border border-[#1e2f44] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Company / Entity</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="e.g. ACMP Inc"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#111c2a] border border-[#1e2f44] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>
              </div>
            </div>

            {/* Amount & Currency */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Payout Amount (USD) *</label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute left-3 top-2.5 text-emerald-400" />
                <input
                  type="number"
                  required
                  min="1"
                  step="0.01"
                  placeholder="12,500.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-[#111c2a] border border-[#1e2f44] rounded-lg pl-9 pr-3 py-2 text-sm font-semibold text-white focus:outline-none focus:border-cyan-500 transition"
                />
              </div>
            </div>

            {/* Rail Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Routing Rail</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'ACH Transfer', label: 'ACH Transfer', speed: 'Next Day', fee: '$0.25', color: 'border-cyan-500/40 text-cyan-400' },
                  { id: 'Wire', label: 'FedWire', speed: 'Same Day', fee: '$12.00', color: 'border-emerald-500/40 text-emerald-400' },
                  { id: 'SEPA Instant', label: 'SEPA Instant', speed: '< 10 sec', fee: '€0.50', color: 'border-purple-500/40 text-purple-400' },
                  { id: 'Local RTP', label: 'Local RTP', speed: 'Instant', fee: '$0.40', color: 'border-amber-500/40 text-amber-400' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRail(item.id as any)}
                    className={`p-2.5 rounded-lg border text-left transition flex flex-col justify-between ${
                      rail === item.id
                        ? 'bg-[#142336] border-cyan-400 shadow-sm shadow-cyan-500/10'
                        : 'bg-[#101b28] border-[#1e2f44] hover:bg-[#132132] text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-white">{item.label}</span>
                      <span className={`text-[10px] font-mono font-semibold ${item.color}`}>{item.speed}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono mt-1">Fee: {item.fee}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Purpose / Memo */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Reference / Memo</label>
              <input
                type="text"
                placeholder="Vendor invoice, contract payout..."
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full bg-[#111c2a] border border-[#1e2f44] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            {/* Real-time compliance check banner */}
            <div className="p-3 rounded-lg bg-[#0e1a27] border border-[#1b2b3e] flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-300 text-[11px]">OFAC & KYC Clearance</span>
              </div>
              <span className="text-emerald-400 font-mono font-medium text-[11px]">PRE-CLEARED (0.01s)</span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#182637]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-[#182637] transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isProcessing}
                className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition flex items-center space-x-1.5 shadow-lg shadow-emerald-500/20 disabled:opacity-50"
              >
                {isProcessing ? (
                  <span>Evaluating Risk...</span>
                ) : (
                  <>
                    <span>Execute Payout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
