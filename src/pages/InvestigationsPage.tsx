import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FolderSearch, 
  Plus, 
  ShieldAlert, 
  Clock, 
  User, 
  CheckCircle2, 
  ChevronRight, 
  ArrowUpRight,
  Filter,
  FileText,
  X
} from 'lucide-react';
import { RiskBadge } from '../components/common/RiskBadge';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { useNotifications } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import { InvestigationCase, CaseStage, RiskLevel } from '../types';
import { investigationsApi } from '../services/api';

export const InvestigationsPage: React.FC = () => {
  const [cases, setCases] = useState<InvestigationCase[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stageFilter, setStageFilter] = useState<string>('ALL');
  
  // Create Modal State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [transactionId, setTransactionId] = useState('TXN-10245');
  const [priority, setPriority] = useState<RiskLevel>('HIGH');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { showToast } = useNotifications();
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchCases = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await investigationsApi.getAll({
        stage: stageFilter !== 'ALL' ? stageFilter : undefined
      });
      if (res.data) setCases(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch investigation cases');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, [stageFilter]);

  const handleCreateCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !transactionId) return;

    setIsSubmitting(true);
    try {
      await investigationsApi.create({
        title,
        description,
        transactionId,
        priority,
        assignedTo: user?.name || 'Ananya Verma'
      });
      showToast({
        type: 'success',
        title: 'Investigation Case Opened',
        message: `Case created and assigned to ${user?.name || 'Analyst'}.`
      });
      setIsCreateOpen(false);
      setTitle('');
      setDescription('');
      fetchCases();
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Creation Failed',
        message: err.message || 'Could not open case.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStage = async (caseId: string, newStage: CaseStage) => {
    try {
      await investigationsApi.updateStage(caseId, newStage);
      showToast({
        type: 'success',
        title: 'Stage Updated',
        message: `Case moved to ${newStage.replace('_', ' ')}.`
      });
      fetchCases();
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Update Failed',
        message: err.message || 'Could not update stage.'
      });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-800/50">
              SOC DOSSIERS
            </span>
            <span className="text-xs text-slate-400 font-mono">16 Open In-Depth Cases</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Fraud Investigation Cases
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Structured forensic casework with evidence trails, multi-analyst notes, and SAR readiness.
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold shadow-md shadow-cyan-500/20 flex items-center space-x-1.5 transition self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Open New Case</span>
        </button>
      </div>

      {/* Stage Filter Pills */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase font-mono mr-1">Case Stage:</span>
        {['ALL', 'TRIAGE', 'FORENSIC_REVIEW', '2FA_CHALLENGE', 'ESCALATED', 'CLOSED'].map(st => (
          <button
            key={st}
            onClick={() => setStageFilter(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition font-mono ${
              stageFilter === st
                ? 'bg-cyan-600 text-white shadow-md'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {st.replace('_', ' ')}
          </button>
        ))}
      </div>

      {error && <ErrorState message={error} onRetry={fetchCases} />}

      {/* Cases List */}
      {isLoading ? (
        <SkeletonTable rows={6} />
      ) : cases.length === 0 ? (
        <EmptyState
          title="No Investigation Cases"
          description="There are currently no cases in this pipeline stage."
          actionText="Open New Case"
          onAction={() => setIsCreateOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cases.map((c) => (
            <div
              key={c.id}
              className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-4 shadow-lg shadow-black/20"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-cyan-400">{c.id}</span>
                  <RiskBadge level={c.priority} size="sm" />
                </div>

                <h3 className="text-sm font-bold text-white tracking-tight line-clamp-1">
                  {c.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {c.description}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-500 font-mono text-[11px]">Linked TXN:</span>
                  <button
                    onClick={() => navigate(`/transactions/${c.transactionId}`)}
                    className="font-mono font-bold text-cyan-400 hover:underline flex items-center space-x-1"
                  >
                    <span>{c.transactionId}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-500 font-mono text-[11px]">Assigned:</span>
                  <span className="font-semibold text-white">{c.assignedTo}</span>
                </div>

                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-500 font-mono text-[11px]">Stage:</span>
                  <select
                    value={c.stage}
                    onChange={(e) => handleUpdateStage(c.id, e.target.value as CaseStage)}
                    className="p-1 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono font-bold text-cyan-300 focus:outline-none"
                  >
                    <option value="TRIAGE">Triage</option>
                    <option value="FORENSIC_REVIEW">Forensic Review</option>
                    <option value="2FA_CHALLENGE">2FA Challenge</option>
                    <option value="ESCALATED">Escalated</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono border-t border-slate-800/60">
                <span>Updated: {new Date(c.updatedAt).toLocaleDateString()}</span>
                <button
                  onClick={() => navigate(`/transactions/${c.transactionId}`)}
                  className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center space-x-1"
                >
                  <span>Inspect Forensic Dossier</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Case Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <FolderSearch className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Open Investigation Case</h3>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCase} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Case Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Velocity surge and Impossible Travel anomaly"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Transaction ID *</label>
                <input
                  type="text"
                  required
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="TXN-10245"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as RiskLevel)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
                >
                  <option value="CRITICAL">CRITICAL (Immediate SAR candidate)</option>
                  <option value="HIGH">HIGH (Hold funds / 2FA check)</option>
                  <option value="MEDIUM">MEDIUM (Customer outreach)</option>
                  <option value="LOW">LOW (Informational review)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Forensic Notes & Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail anomaly patterns, customer verification responses, IP proxy indicators..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20"
                >
                  {isSubmitting ? 'Opening Case...' : 'Create Case'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
