import React, { useState } from 'react';
import { X, ShieldCheck, Sliders, Zap, Check, Lock } from 'lucide-react';

interface FraudShieldControlsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FraudShieldControlsModal: React.FC<FraudShieldControlsModalProps> = ({ isOpen, onClose }) => {
  const [autoClearThreshold, setAutoClearThreshold] = useState('50000');
  const [velocityRule, setVelocityRule] = useState(true);
  const [sanctionsWatchlist, setSanctionsWatchlist] = useState(true);
  const [vpnTorBlock, setVpnTorBlock] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0c141f] border border-[#1e2f44] rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#182637] bg-[#0e1824]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-semibold text-white">Fraud Shield Policy Controls</h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-800/40">
                  ACTIVATED
                </span>
              </div>
              <p className="text-xs text-slate-400">Tune auto-clear thresholds, velocity filters, and SLA safety tolerances</p>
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
        <div className="p-6 space-y-5 overflow-y-auto">
          
          {/* Threshold input */}
          <div className="p-4 rounded-xl bg-[#101b28] border border-[#1e2f44] space-y-2">
            <label className="text-xs font-semibold text-white flex items-center justify-between">
              <span>Auto-Clear Amount Ceiling (USD)</span>
              <span className="text-emerald-400 font-mono font-bold">${parseInt(autoClearThreshold || '0').toLocaleString()}</span>
            </label>
            <p className="text-[11px] text-slate-400">
              Payouts below this value with risk score &lt; 25 are cleared instantly in milliseconds.
            </p>
            <input
              type="range"
              min="5000"
              max="150000"
              step="5000"
              value={autoClearThreshold}
              onChange={(e) => setAutoClearThreshold(e.target.value)}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Toggle Switches */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#101b28] border border-[#1e2f44]">
              <div>
                <div className="text-xs font-semibold text-white">Real-Time Velocity Burst Shield</div>
                <div className="text-[10px] text-slate-400">Hold payouts if &gt; 3 transactions occur within 5 minutes</div>
              </div>
              <button
                onClick={() => setVelocityRule(!velocityRule)}
                className={`w-10 h-6 rounded-full transition relative ${velocityRule ? 'bg-cyan-500' : 'bg-slate-700'}`}
              >
                <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition ${velocityRule ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#101b28] border border-[#1e2f44]">
              <div>
                <div className="text-xs font-semibold text-white">Global Sanctions & OFAC Screening</div>
                <div className="text-[10px] text-slate-400">Continuous PEP, Specially Designated Nationals, and adverse media checks</div>
              </div>
              <button
                onClick={() => setSanctionsWatchlist(!sanctionsWatchlist)}
                className={`w-10 h-6 rounded-full transition relative ${sanctionsWatchlist ? 'bg-cyan-500' : 'bg-slate-700'}`}
              >
                <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition ${sanctionsWatchlist ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#101b28] border border-[#1e2f44]">
              <div>
                <div className="text-xs font-semibold text-white">TOR / Anonymizing Proxy Auto-Quarantine</div>
                <div className="text-[10px] text-slate-400">Flag payout initiation requests originating from darknet exit subnets</div>
              </div>
              <button
                onClick={() => setVpnTorBlock(!vpnTorBlock)}
                className={`w-10 h-6 rounded-full transition relative ${vpnTorBlock ? 'bg-cyan-500' : 'bg-slate-700'}`}
              >
                <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition ${vpnTorBlock ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#182637] bg-[#0e1824]">
          <span className="text-xs text-slate-400">92% SLA safety guarantee verified</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-[#182637] transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition flex items-center space-x-1"
            >
              {savedSuccess ? <Check className="w-4 h-4" /> : null}
              <span>{savedSuccess ? 'Saved' : 'Save Policies'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
