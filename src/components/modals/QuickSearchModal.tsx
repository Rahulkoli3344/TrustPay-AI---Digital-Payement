import React, { useState } from 'react';
import { X, Search, ArrowRight, ShieldAlert, CheckCircle, FileText, User } from 'lucide-react';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (query: string) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const demoItems = [
    { title: 'ACMP Inc', type: 'Recipient', detail: '$18,420 • Compliance hold', id: 'TRACE-4231.5' },
    { title: 'NovaPay', type: 'Recipient', detail: '$6,120 • In review', id: 'TRACE-4230.1' },
    { title: 'Zetta LLC', type: 'Recipient', detail: '$2,980 • Queued', id: 'TRACE-4229.8' },
    { title: 'ACH Transfer Batch #08A', type: 'Rail Batch', detail: '$476,000 • 65% capacity', id: 'BATCH-ACH-08A' },
    { title: 'FedWire High-Value Batch #08B', type: 'Rail Batch', detail: '$289,000 • Reconciled', id: 'BATCH-WIRE-08B' },
    { title: 'Overdue Hold #4231.5', type: 'Exception', detail: 'Fri Peak Spike • Risk 82/100', id: 'EXC-4231.5' }
  ];

  const filtered = demoItems.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.id.toLowerCase().includes(query.toLowerCase()) ||
    item.detail.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0c141f] border border-[#1e2f44] rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col">
        
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#182637] bg-[#0e1824]">
          <Search className="w-4 h-4 text-cyan-400 mr-3 flex-shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search payouts, Trace ID, recipients, rails..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-[#182637]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectResult(item.title);
                  onClose();
                }}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#121f30] cursor-pointer transition text-xs group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-7 h-7 rounded-lg bg-[#142336] flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white group-hover:text-cyan-300 transition flex items-center space-x-2">
                      <span>{item.title}</span>
                      <span className="text-[10px] font-mono text-slate-500">{item.id}</span>
                    </div>
                    <div className="text-[11px] text-slate-400">{item.detail}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#142336] text-slate-300">
                    {item.type}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition" />
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-slate-500 text-xs">
              No matching payouts or recipients found.
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 border-t border-[#182637] bg-[#0a111a] flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Navigate with ↑ ↓</span>
          <span>Press ESC to close</span>
        </div>

      </div>
    </div>
  );
};
