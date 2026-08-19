import React from 'react';
import { X, CheckCircle2, RefreshCw, Layers, ShieldCheck, Download, ArrowUpRight } from 'lucide-react';

interface ReconciliationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReconciliationModal: React.FC<ReconciliationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const ledgerEntries = [
    { id: 'REC-9018', batch: 'BATCH-2026-08A', rail: 'ACH Transfer', matched: '$476,210.00', bankAck: '$476,210.00', status: 'MATCHED', time: '12:40 PM' },
    { id: 'REC-9019', batch: 'BATCH-2026-08B', rail: 'FedWire', matched: '$289,450.00', bankAck: '$289,450.00', status: 'MATCHED', time: '11:15 AM' },
    { id: 'REC-9020', batch: 'BATCH-2026-08C', rail: 'SEPA Instant', matched: '$176,120.00', bankAck: '$176,120.00', status: 'MATCHED', time: '10:02 AM' },
    { id: 'REC-9021', batch: 'BATCH-2026-08D', rail: 'Local RTP', matched: '$93,112.00', bankAck: '$91,692.00', status: 'PENDING_DELTA', time: '09:30 AM' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#0c141f] border border-[#1e2f44] rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#182637] bg-[#0e1824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-semibold text-white">Daily Reconciliation Ledger</h2>
                <span className="px-2 py-0.5 rounded-full bg-sky-950 text-sky-300 text-[10px] font-bold border border-sky-800/40">
                  98.7% MATCHED
                </span>
              </div>
              <p className="text-xs text-slate-400">Continuous 24h bank settlement & ledger balance verification</p>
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
        <div className="p-6 space-y-4 overflow-y-auto">
          
          {/* Summary Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[#101b28] border border-[#1d2d42]">
              <span className="text-xs text-slate-400">Total Settled Volume (24h)</span>
              <div className="text-lg font-black font-mono text-white mt-1">$1,034,892.00</div>
              <span className="text-[10px] text-emerald-400 font-mono">100% Ingested</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#101b28] border border-[#1d2d42]">
              <span className="text-xs text-slate-400">Bank Partner ACKs</span>
              <div className="text-lg font-black font-mono text-emerald-400 mt-1">$1,033,472.00</div>
              <span className="text-[10px] text-slate-400 font-mono">4 Partner Banks Connected</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#101b28] border border-[#1d2d42]">
              <span className="text-xs text-slate-400">In-Transit Delta</span>
              <div className="text-lg font-black font-mono text-amber-400 mt-1">$1,420.00</div>
              <span className="text-[10px] text-amber-400 font-mono">Reconciling batch RTP</span>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="rounded-xl border border-[#1b2b3e] overflow-hidden bg-[#0a111a]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0e1724] border-b border-[#182637] text-slate-400 font-mono text-[10px]">
                <tr>
                  <th className="px-4 py-2.5">BATCH ID</th>
                  <th className="px-4 py-2.5">RAIL</th>
                  <th className="px-4 py-2.5">LEDGER TOTAL</th>
                  <th className="px-4 py-2.5">BANK ACK</th>
                  <th className="px-4 py-2.5">STATUS</th>
                  <th className="px-4 py-2.5 text-right">TIME</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#152335]">
                {ledgerEntries.map((row) => (
                  <tr key={row.id} className="hover:bg-[#0f1a28] transition">
                    <td className="px-4 py-3 font-mono font-medium text-white">{row.batch}</td>
                    <td className="px-4 py-3 text-slate-300">{row.rail}</td>
                    <td className="px-4 py-3 font-mono text-white">{row.matched}</td>
                    <td className="px-4 py-3 font-mono text-emerald-400">{row.bankAck}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        row.status === 'MATCHED'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/40'
                          : 'bg-amber-950/80 text-amber-300 border border-amber-800/40'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-slate-400">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[#182637] bg-[#0e1824] text-xs">
          <span className="text-slate-400">Automated ledger audit completed 14 seconds ago</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition"
          >
            Close Ledger
          </button>
        </div>

      </div>
    </div>
  );
};
