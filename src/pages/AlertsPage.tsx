import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertOctagon, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  Filter, 
  RefreshCw, 
  ArrowUpRight, 
  ChevronRight,
  Sparkles,
  Zap,
  SlidersHorizontal
} from 'lucide-react';
import { RiskBadge } from '../components/common/RiskBadge';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { useNotifications } from '../context/NotificationContext';
import { FraudAlert, AlertSeverity, AlertStatus } from '../types';
import { alertsApi } from '../services/api';

export const AlertsPage: React.FC = () => {
  const [alerts, setAlerts] = useState<FraudAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedAlertIds, setSelectedAlertIds] = useState<string[]>([]);
  
  const { showToast } = useNotifications();
  const navigate = useNavigate();

  const fetchAlerts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await alertsApi.getAll({
        severity: severityFilter !== 'ALL' ? severityFilter : undefined,
        status: statusFilter !== 'ALL' ? statusFilter : undefined
      });
      if (res.data) setAlerts(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch fraud alerts');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, [severityFilter, statusFilter]);

  const handleToggleSelectAll = () => {
    if (selectedAlertIds.length === alerts.length) {
      setSelectedAlertIds([]);
    } else {
      setSelectedAlertIds(alerts.map(a => a.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    if (selectedAlertIds.includes(id)) {
      setSelectedAlertIds(selectedAlertIds.filter(i => i !== id));
    } else {
      setSelectedAlertIds([...selectedAlertIds, id]);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: AlertStatus) => {
    try {
      await alertsApi.updateStatus(id, newStatus);
      showToast({
        type: 'success',
        title: `Alert ${newStatus}`,
        message: `Alert ${id} updated to ${newStatus}.`
      });
      fetchAlerts();
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Update Failed',
        message: err.message || 'Could not update alert status.'
      });
    }
  };

  const handleBulkAcknowledge = async () => {
    for (const id of selectedAlertIds) {
      await alertsApi.updateStatus(id, 'ACKNOWLEDGED');
    }
    showToast({
      type: 'success',
      title: 'Bulk Acknowledged',
      message: `${selectedAlertIds.length} alerts marked as Acknowledged.`
    });
    setSelectedAlertIds([]);
    fetchAlerts();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-950 text-rose-300 text-[10px] font-mono font-bold border border-rose-800/50">
              ALERT QUEUE
            </span>
            <span className="text-xs text-slate-400 font-mono">28 Unresolved Alerts</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Real-Time Threat Alerts
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Automated notifications triggered by rule deviations and AI anomaly engines.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {selectedAlertIds.length > 0 && (
            <button
              onClick={handleBulkAcknowledge}
              className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition flex items-center space-x-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Acknowledge ({selectedAlertIds.length})</span>
            </button>
          )}

          <button
            onClick={fetchAlerts}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Severity Pills */}
          <span className="text-[10px] font-bold text-slate-400 uppercase font-mono mr-1">Severity:</span>
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(sev => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition font-mono ${
                severityFilter === sev
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>

        {/* Status Dropdown */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="NEW">New (Unassigned)</option>
            <option value="ACKNOWLEDGED">Acknowledged</option>
            <option value="RESOLVED">Resolved</option>
          </select>
        </div>
      </div>

      {error && <ErrorState message={error} onRetry={fetchAlerts} />}

      {/* Alerts Table */}
      {isLoading ? (
        <SkeletonTable rows={6} />
      ) : alerts.length === 0 ? (
        <EmptyState
          title="No Active Alerts"
          description="All flagged alerts have been reviewed or triaged."
        />
      ) : (
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  <th className="py-3.5 px-4 w-10">
                    <input
                      type="checkbox"
                      checked={selectedAlertIds.length === alerts.length && alerts.length > 0}
                      onChange={handleToggleSelectAll}
                      className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                    />
                  </th>
                  <th className="py-3.5 px-4">Alert Title</th>
                  <th className="py-3.5 px-4">Severity</th>
                  <th className="py-3.5 px-4">Linked TXN</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Triggered Rule</th>
                  <th className="py-3.5 px-4">Time</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {alerts.map((alert) => (
                  <tr
                    key={alert.id}
                    className="hover:bg-slate-800/40 transition cursor-pointer"
                    onClick={() => navigate(`/transactions/${alert.transactionId}`)}
                  >
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedAlertIds.includes(alert.id)}
                        onChange={() => handleToggleSelect(alert.id)}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                      />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white flex items-center space-x-1.5">
                        <AlertOctagon className={`w-3.5 h-3.5 shrink-0 ${
                          alert.severity === 'CRITICAL' ? 'text-rose-400' :
                          alert.severity === 'HIGH' ? 'text-orange-400' : 'text-amber-400'
                        }`} />
                        <span>{alert.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1 max-w-sm">
                        {alert.description}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <RiskBadge level={alert.severity} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-cyan-400">
                      {alert.transactionId}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      ₹{alert.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-slate-300">
                      {alert.ruleTriggered || 'Anomaly Engine'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                        alert.status === 'NEW' ? 'bg-rose-950 text-rose-300 border border-rose-800/40' :
                        alert.status === 'ACKNOWLEDGED' ? 'bg-amber-950 text-amber-300 border border-amber-800/40' :
                        'bg-emerald-950 text-emerald-300 border border-emerald-800/40'
                      }`}>
                        {alert.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end space-x-1.5">
                        {alert.status === 'NEW' && (
                          <button
                            onClick={() => handleUpdateStatus(alert.id, 'ACKNOWLEDGED')}
                            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-200 font-bold transition"
                          >
                            Ack
                          </button>
                        )}
                        {alert.status !== 'RESOLVED' && (
                          <button
                            onClick={() => handleUpdateStatus(alert.id, 'RESOLVED')}
                            className="px-2 py-1 rounded bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-800/40 text-[11px] font-bold transition"
                          >
                            Resolve
                          </button>
                        )}
                        <button
                          onClick={() => navigate(`/transactions/${alert.transactionId}`)}
                          className="p-1.5 rounded-lg bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600/40"
                          title="Inspect Forensics"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
