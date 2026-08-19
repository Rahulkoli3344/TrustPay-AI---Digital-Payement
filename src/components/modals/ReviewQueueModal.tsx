import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle2, AlertTriangle, Clock, RefreshCw, FileText, ArrowRight, UserCheck } from 'lucide-react';

export interface QueueItem {
  id: string;
  recipient: string;
  amount: number;
  status: 'Compliance hold' | 'In review' | 'Queued' | 'Released';
  riskScore: number;
  flagReason: string;
  rail: string;
  timestamp: string;
}

interface ReviewQueueModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: QueueItem[];
  onRelease: (id: string) => void;
  onReject: (id: string) => void;
}

export const ReviewQueueModal: React.FC<ReviewQueueModalProps> = ({
  isOpen,
  onClose,
  items,
  onRelease,
  onReject
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(items[0]?.id || null);

  if (!isOpen) return null;

  const selectedItem = items.find(i => i.id === selectedId) || items[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0c141f] border border-[#1e2f44] rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#182637] bg-[#0e1824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-semibold text-white">Exceptions & Compliance Queue</h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-950 text-amber-400 text-[10px] font-bold border border-amber-800/40">
                  {items.filter(i => i.status !== 'Released').length} Action Required
                </span>
              </div>
              <p className="text-xs text-slate-400">Review suspicious transaction holds and automated sanctions flags</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#182637] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2-Column Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
          
          {/* Left Column: List of items */}
          <div className="md:col-span-5 border-r border-[#182637] overflow-y-auto p-4 space-y-2.5 bg-[#090f17]">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block px-1">
              Active Exceptions
            </span>

            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`p-3 rounded-xl border cursor-pointer transition ${
                  selectedItem?.id === item.id
                    ? 'bg-[#142234] border-cyan-500 shadow-md'
                    : 'bg-[#0f1926] border-[#1b2b3e] hover:bg-[#121f2f] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-white truncate max-w-[140px]">
                    {item.recipient}
                  </span>
                  <span className="text-xs font-mono font-bold text-white">
                    ${item.amount.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className={`px-2 py-0.5 rounded-md font-medium text-[10px] ${
                    item.status === 'Compliance hold'
                      ? 'bg-amber-950/80 text-amber-300 border border-amber-800/40'
                      : item.status === 'In review'
                      ? 'bg-sky-950/80 text-sky-300 border border-sky-800/40'
                      : item.status === 'Released'
                      ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/40'
                      : 'bg-slate-800 text-slate-300'
                  }`}>
                    {item.status}
                  </span>

                  <span className="text-slate-400 font-mono text-[10px]">
                    Score: <strong className={item.riskScore > 70 ? 'text-rose-400' : 'text-amber-400'}>{item.riskScore}/100</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Item Deep-Dive & Forensic Actions */}
          {selectedItem ? (
            <div className="md:col-span-7 p-6 overflow-y-auto space-y-5 bg-[#0c141f]">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">
                    TRACE ID: {selectedItem.id}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">{selectedItem.recipient}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Routing Rail: <strong className="text-slate-200">{selectedItem.rail}</strong></p>
                </div>

                <div className="text-right">
                  <div className="text-xl font-black font-mono text-white">
                    ${selectedItem.amount.toLocaleString()}
                  </div>
                  <span className="text-[11px] text-slate-400">{selectedItem.timestamp}</span>
                </div>
              </div>

              {/* Risk Diagnostic Card */}
              <div className="p-4 rounded-xl bg-[#111c2a] border border-[#1e2f44] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200 flex items-center space-x-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Trigger Reason</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-950/60 text-rose-300 border border-rose-800/40 font-bold">
                    HIGH RISK INDEX
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed bg-[#0a111a] p-3 rounded-lg border border-[#172538] font-mono">
                  {selectedItem.flagReason}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#0e1724]">
                    <span className="text-slate-400 text-[10px] block">Sanctions / Watchlist:</span>
                    <span className="text-emerald-400 font-semibold mt-0.5 block">0 Direct Matches</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0e1724]">
                    <span className="text-slate-400 text-[10px] block">Velocity Delta:</span>
                    <span className="text-amber-400 font-semibold mt-0.5 block">+340% Above Avg</span>
                  </div>
                </div>
              </div>

              {/* Manual Override Action Buttons */}
              <div className="pt-3 border-t border-[#182637] flex items-center justify-between">
                <div className="text-xs text-slate-400 flex items-center space-x-1">
                  <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Audit trail will record your override decision</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onReject(selectedItem.id)}
                    className="px-3.5 py-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs font-semibold border border-rose-800/50 transition"
                  >
                    Block Payout
                  </button>
                  <button
                    onClick={() => onRelease(selectedItem.id)}
                    className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition flex items-center space-x-1 shadow-lg shadow-emerald-500/20"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve & Release</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="md:col-span-7 flex items-center justify-center p-8 text-slate-500 text-xs">
              Select an exception to inspect details.
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
