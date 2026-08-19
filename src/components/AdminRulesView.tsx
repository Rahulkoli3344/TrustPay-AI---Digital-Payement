import React, { useState } from 'react';
import { 
  Sliders, 
  Plus, 
  ToggleLeft, 
  ToggleRight, 
  Trash2, 
  ShieldCheck, 
  History, 
  AlertCircle, 
  Save, 
  X,
  Lock,
  Zap,
  Activity,
  Cpu
} from 'lucide-react';
import { AuditLog, FraudRule } from '../types';

interface AdminRulesViewProps {
  rules: FraudRule[];
  auditLogs: AuditLog[];
  onToggleRule: (id: string, isEnabled: boolean) => Promise<void>;
  onCreateRule: (rule: Partial<FraudRule>) => Promise<void>;
  onDeleteRule: (id: string) => Promise<void>;
}

export const AdminRulesView: React.FC<AdminRulesViewProps> = ({
  rules,
  auditLogs,
  onToggleRule,
  onCreateRule,
  onDeleteRule
}) => {
  const [activeTab, setActiveTab] = useState<'rules' | 'audit_logs' | 'system'>('rules');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Rule State
  const [newRuleName, setNewRuleName] = useState('');
  const [newRuleDesc, setNewRuleDesc] = useState('');
  const [newRuleCategory, setNewRuleCategory] = useState<'AMOUNT_THRESHOLD' | 'VELOCITY' | 'DEVICE_INTELLIGENCE' | 'GEO_ANOMALY' | 'AUTH_FAILURE'>('AMOUNT_THRESHOLD');
  const [newRuleThreshold, setNewRuleThreshold] = useState('50000');
  const [newRuleModifier, setNewRuleModifier] = useState(25);
  const [newRuleAction, setNewRuleAction] = useState<'FLAG_FOR_REVIEW' | 'AUTO_BLOCK' | 'REQUIRE_STEP_UP_2FA'>('FLAG_FOR_REVIEW');

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;

    await onCreateRule({
      name: newRuleName,
      description: newRuleDesc,
      category: newRuleCategory,
      thresholdValue: newRuleThreshold,
      riskScoreModifier: Number(newRuleModifier),
      action: newRuleAction,
      isEnabled: true,
      priority: 2
    });

    setIsAddModalOpen(false);
    setNewRuleName('');
    setNewRuleDesc('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/90 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              Fraud Policy & Rule Engine Administration
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure dynamic heuristic thresholds, velocity governors, and compliance triggers
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('rules')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                activeTab === 'rules' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Active Rules ({rules.length})
            </button>
            <button
              onClick={() => setActiveTab('audit_logs')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                activeTab === 'audit_logs' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Audit Logs ({auditLogs.length})
            </button>
            <button
              onClick={() => setActiveTab('system')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                activeTab === 'system' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ML Engine Health
            </button>
          </div>

          {activeTab === 'rules' && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-md shadow-indigo-600/20"
            >
              <Plus className="w-4 h-4" />
              <span>Create Rule</span>
            </button>
          )}
        </div>
      </div>

      {/* Rules List Tab */}
      {activeTab === 'rules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className={`p-4 rounded-xl border transition ${
                rule.isEnabled
                  ? 'bg-slate-900/90 border-slate-800 shadow-sm'
                  : 'bg-slate-950/40 border-slate-900 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-sm">{rule.name}</span>
                    <span className="px-1.5 py-0.2 bg-slate-800 text-cyan-300 font-mono text-[10px] rounded border border-slate-700">
                      {rule.category.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{rule.description}</p>
                </div>

                {/* Toggle switch */}
                <button
                  onClick={() => onToggleRule(rule.id, !rule.isEnabled)}
                  className="text-indigo-400 hover:text-indigo-300 transition p-1"
                  title={rule.isEnabled ? 'Disable Rule' : 'Enable Rule'}
                >
                  {rule.isEnabled ? (
                    <ToggleRight className="w-7 h-7 text-emerald-400" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-slate-600" />
                  )}
                </button>
              </div>

              {/* Rule Parameters */}
              <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-800/80 text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Threshold:</span>
                  <span className="font-semibold text-slate-200">
                    {String(rule.thresholdValue)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Risk Penalty:</span>
                  <span className="font-bold text-amber-400">+{rule.riskScoreModifier} pts</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Triggered:</span>
                  <span className="font-bold text-slate-300">{rule.triggeredCount} times</span>
                </div>
              </div>

              {/* Action badge & Delete */}
              <div className="flex items-center justify-between mt-3 pt-2 text-xs">
                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-950 text-slate-300 font-medium border border-slate-800">
                  Action: <strong>{rule.action.replace(/_/g, ' ')}</strong>
                </span>

                <button
                  onClick={() => onDeleteRule(rule.id)}
                  className="text-slate-500 hover:text-rose-400 transition text-xs flex items-center space-x-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Audit Logs Tab */}
      {activeTab === 'audit_logs' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-800 text-xs font-bold text-slate-300 uppercase tracking-wider">
            System & Analyst Immutable Audit Trail (PCI-DSS Compliant)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 text-slate-400 text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="py-2.5 px-4">Timestamp</th>
                  <th className="py-2.5 px-4">Actor</th>
                  <th className="py-2.5 px-4">Action</th>
                  <th className="py-2.5 px-4">Entity</th>
                  <th className="py-2.5 px-4">Details</th>
                  <th className="py-2.5 px-4">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-4 font-mono text-slate-400 text-[11px]">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-white">
                      {log.actor.name} ({log.actor.role})
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[10px] font-mono font-bold border border-indigo-800/50">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 font-mono text-slate-300">
                      {log.entityId}
                    </td>
                    <td className="py-2.5 px-4 text-slate-300 max-w-xs truncate">
                      {log.details}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-slate-500 text-[11px]">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* System Health Tab */}
      {activeTab === 'system' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase mb-2">
              <Cpu className="w-4 h-4" />
              <span>Inference Engine Latency</span>
            </div>
            <div className="text-2xl font-bold text-white">14.2 ms</div>
            <p className="text-xs text-slate-400 mt-1">Real-time Spring Boot REST & Gemini 3.7 Flash bridge</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs uppercase mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>ML Model Accuracy</span>
            </div>
            <div className="text-2xl font-bold text-emerald-400">97.8%</div>
            <p className="text-xs text-slate-400 mt-1">Tested on 500k synthetic financial vectors</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase mb-2">
              <Activity className="w-4 h-4" />
              <span>False Positive Ratio</span>
            </div>
            <div className="text-2xl font-bold text-amber-400">2.1%</div>
            <p className="text-xs text-slate-400 mt-1">Significantly below industry standard threshold of 4.5%</p>
          </div>
        </div>
      )}

      {/* Create Rule Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-5 shadow-2xl text-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Create New Fraud Prevention Rule</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5 py-4 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Rule Name:</label>
                <input
                  type="text"
                  placeholder="e.g. Midnight High-Value P2P Block"
                  value={newRuleName}
                  onChange={(e) => setNewRuleName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Description:</label>
                <textarea
                  rows={2}
                  placeholder="Explains what risk condition this rule catches..."
                  value={newRuleDesc}
                  onChange={(e) => setNewRuleDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Category:</label>
                  <select
                    value={newRuleCategory}
                    onChange={(e) => setNewRuleCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="AMOUNT_THRESHOLD">Amount Threshold</option>
                    <option value="VELOCITY">Velocity Limit</option>
                    <option value="DEVICE_INTELLIGENCE">Device Intelligence</option>
                    <option value="GEO_ANOMALY">Geo Anomaly</option>
                    <option value="AUTH_FAILURE">Auth Failure</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Threshold Value:</label>
                  <input
                    type="text"
                    value={newRuleThreshold}
                    onChange={(e) => setNewRuleThreshold(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Risk Score Penalty:</label>
                  <input
                    type="number"
                    value={newRuleModifier}
                    onChange={(e) => setNewRuleModifier(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-bold focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Action Triggered:</label>
                  <select
                    value={newRuleAction}
                    onChange={(e) => setNewRuleAction(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="FLAG_FOR_REVIEW">Flag for Review</option>
                    <option value="REQUIRE_STEP_UP_2FA">Require Step-Up 2FA</option>
                    <option value="AUTO_BLOCK">Auto Block</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3 py-1.5 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition"
                >
                  Save & Activate Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
