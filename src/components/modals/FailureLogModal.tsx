import React from 'react';
import { X, AlertCircle, RefreshCw, CheckCircle, ShieldX } from 'lucide-react';

interface FailureLogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FailureLogModal: React.FC<FailureLogModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const failureLogs = [
    {
      id: 'ERR-4029',
      recipient: 'Global Freight Ltd',
      amount: '$14,200.00',
      reason: 'Invalid IBAN checksum on target account',
      rail: 'SEPA Instant',
      status: 'AUTO_REFUNDED',
      time: '18 mins ago'
    },
    {
      id: 'ERR-4030',
      recipient: 'TechFlow Corp',
      amount: '$8,950.00',
      reason: 'Beneficiary bank temporary timeout (504 Gateway)',
      rail: 'FedWire',
      status: 'RESOLVED_RETRY',
      time: '1h ago'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0c141f] border border-[#1e2f44] rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[80vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#182637] bg-[#0e1824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-semibold text-white">Payout Failure Log & Diagnostics</h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-800/40">
                  99.92% SUCCESS RATE
                </span>
              </div>
              <p className="text-xs text-slate-400">Traceable bank network errors and auto-recovery attempts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#182637] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of Failure items */}
        <div className="p-6 space-y-3 overflow-y-auto">
          {failureLogs.map((log) => (
            <div key={log.id} className="p-4 rounded-xl bg-[#101b28] border border-[#1e2f44] space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-rose-400 font-bold">{log.id}</span>
                  <h4 className="text-sm font-semibold text-white mt-0.5">{log.recipient}</h4>
                </div>
                <div className="text-right">
                  <span className="text-sm font-mono font-bold text-white">{log.amount}</span>
                  <span className="text-[10px] text-slate-400 block">{log.time}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#090f17] border border-[#172538] text-xs font-mono text-slate-300">
                <span className="text-rose-400 font-bold">Failure Cause:</span> {log.reason}
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400">Rail: <strong className="text-slate-200">{log.rail}</strong></span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-300 border border-emerald-800/40 font-mono text-[10px] font-bold">
                  {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-3 border-t border-[#182637] bg-[#0e1824]">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#182637] hover:bg-[#203247] text-white text-xs font-medium transition"
          >
            Close Log
          </button>
        </div>

      </div>
    </div>
  );
};
