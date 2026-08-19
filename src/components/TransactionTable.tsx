import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  AlertTriangle, 
  Eye, 
  Smartphone, 
  MapPin, 
  Clock, 
  ShieldAlert,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Zap,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Globe,
  Radio,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { RiskLevel, Transaction, TransactionStatus } from '../types';
import { formatExactCurrency, getRiskColor, getStatusBadge, formatTimeAgo } from '../utils/formatters';

interface TransactionTableProps {
  transactions: Transaction[];
  selectedTransactionId?: string;
  onSelectTransaction: (tx: Transaction) => void;
  currency: 'INR' | 'USD';
  filterRisk: string;
  onFilterRiskChange: (risk: string) => void;
  filterStatus: string;
  onFilterStatusChange: (status: string) => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
}

type SortField = 'timestamp' | 'amount' | 'riskScore' | 'id';
type SortOrder = 'asc' | 'desc';

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  selectedTransactionId,
  onSelectTransaction,
  currency,
  filterRisk,
  onFilterRiskChange,
  filterStatus,
  onFilterStatusChange,
  searchQuery,
  onSearchQueryChange
}) => {
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'timestamp') {
        comparison = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      } else if (sortField === 'amount') {
        comparison = a.amount - b.amount;
      } else if (sortField === 'riskScore') {
        comparison = a.riskScore - b.riskScore;
      } else if (sortField === 'id') {
        comparison = a.id.localeCompare(b.id);
      }
      return sortOrder === 'desc' ? -comparison : comparison;
    });
  }, [transactions, sortField, sortOrder]);

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3 h-3 text-slate-500 inline ml-1 opacity-60" />;
    }
    return sortOrder === 'asc' 
      ? <ArrowUp className="w-3 h-3 text-cyan-400 inline ml-1" />
      : <ArrowDown className="w-3 h-3 text-cyan-400 inline ml-1" />;
  };

  return (
    <div className="bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
      
      {/* Top Filter & Search Bar */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-950/60">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="input-search-tx"
            type="text"
            placeholder="Search by TXN ID, Customer, Merchant, City, IP..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition font-mono"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Risk Filter Chips */}
          <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400 text-[11px] px-2 font-bold uppercase tracking-wider font-mono">Risk:</span>
            {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((tier) => (
              <button
                key={tier}
                onClick={() => onFilterRiskChange(tier)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold transition ${
                  filterRisk === tier
                    ? tier === 'CRITICAL' ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30' :
                      tier === 'HIGH' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 font-extrabold' :
                      tier === 'MEDIUM' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30' :
                      tier === 'LOW' ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30' :
                      'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>

          {/* Status Dropdown */}
          <select
            id="select-status-filter"
            value={filterStatus}
            onChange={(e) => onFilterStatusChange(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="FLAGGED">Flagged Suspicious</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="BLOCKED">Auto Blocked</option>
            <option value="CONFIRMED_FRAUD">Confirmed Fraud</option>
            <option value="RESOLVED_LEGITIMATE">Resolved Legitimate</option>
            <option value="APPROVED">Approved</option>
          </select>

        </div>

      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider text-[10px] font-mono border-b border-slate-800">
            <tr>
              <th 
                className="py-3.5 px-4 cursor-pointer hover:text-cyan-400 transition"
                onClick={() => handleSort('id')}
              >
                Transaction ID {renderSortIcon('id')}
              </th>
              <th className="py-3.5 px-4">Customer & Merchant Channel</th>
              <th 
                className="py-3.5 px-4 cursor-pointer hover:text-cyan-400 transition"
                onClick={() => handleSort('amount')}
              >
                Amount {renderSortIcon('amount')}
              </th>
              <th 
                className="py-3.5 px-4 cursor-pointer hover:text-cyan-400 transition"
                onClick={() => handleSort('riskScore')}
              >
                Risk Score {renderSortIcon('riskScore')}
              </th>
              <th className="py-3.5 px-4">Risk Tier</th>
              <th className="py-3.5 px-4">Device & Telemetry</th>
              <th className="py-3.5 px-4">Status</th>
              <th 
                className="py-3.5 px-4 cursor-pointer hover:text-cyan-400 transition"
                onClick={() => handleSort('timestamp')}
              >
                Time {renderSortIcon('timestamp')}
              </th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 font-sans">
            {sortedTransactions.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-14 text-center text-slate-400">
                  <AlertTriangle className="w-7 h-7 mx-auto mb-2.5 text-slate-500 opacity-60" />
                  <p className="font-semibold text-slate-300">No transactions match current filter parameters</p>
                  <p className="text-[11px] text-slate-500 mt-1">Try resetting search filters or simulating a test payload</p>
                </td>
              </tr>
            ) : (
              sortedTransactions.map((tx) => {
                const riskStyles = getRiskColor(tx.riskLevel);
                const statusBadge = getStatusBadge(tx.status);
                const isSelected = selectedTransactionId === tx.id;
                const initials = tx.customerName.split(' ').map(n => n[0]).join('').slice(0, 2);

                return (
                  <tr
                    key={tx.id}
                    onClick={() => onSelectTransaction(tx)}
                    className={`cursor-pointer transition-all duration-150 ${
                      isSelected 
                        ? 'bg-cyan-950/50 border-l-4 border-l-cyan-400 ring-1 ring-cyan-500/20' 
                        : 'hover:bg-slate-800/60'
                    }`}
                  >
                    {/* TXN ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-100">
                      <div className="flex items-center space-x-2">
                        {tx.riskLevel === 'CRITICAL' ? (
                          <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                          </span>
                        ) : tx.riskLevel === 'HIGH' ? (
                          <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600 flex-shrink-0" />
                        )}
                        <span className="hover:text-cyan-400 transition">{tx.id}</span>
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center font-bold text-xs text-cyan-300 flex-shrink-0 shadow-inner">
                          {initials}
                        </div>
                        <div>
                          <div className="font-bold text-white truncate max-w-[140px] text-xs">{tx.customerName}</div>
                          <div className="text-[10px] text-slate-400 flex items-center space-x-1.5 mt-0.5">
                            <span className="px-1.5 py-0.2 rounded bg-slate-800/90 text-slate-300 font-mono text-[9px] font-bold border border-slate-700/50">
                              {tx.paymentMethod}
                            </span>
                            <span className="truncate max-w-[95px] text-slate-400">{tx.merchantName}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4">
                      <div className="font-black text-white text-sm font-sans">
                        {formatExactCurrency(tx.amount, currency)}
                      </div>
                      {tx.anomalyDeviationPercent > 50 && (
                        <div className="text-[10px] text-rose-400 font-extrabold flex items-center space-x-0.5">
                          <span>+{tx.anomalyDeviationPercent}% vs avg</span>
                        </div>
                      )}
                    </td>

                    {/* Risk Score Meter */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-9 text-right font-black text-sm font-mono" style={{ color: riskStyles.text.split(' ')[0] }}>
                          {tx.riskScore}
                        </div>
                        <div className="w-16 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700/50">
                          <div
                            className={`h-full ${riskStyles.bar}`}
                            style={{ width: `${tx.riskScore}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Risk Level Badge */}
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black tracking-wide font-mono ${riskStyles.badge}`}>
                        {tx.riskLevel}
                      </span>
                    </td>

                    {/* Device / Location */}
                    <td className="py-3.5 px-4 text-[11px] text-slate-300">
                      <div className="flex items-center space-x-1.5 truncate max-w-[160px]">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate text-slate-200">{tx.device.deviceName}</span>
                        {tx.device.isNewDevice && (
                          <span className="px-1.5 py-0.2 bg-amber-500/20 text-amber-300 text-[9px] rounded font-extrabold border border-amber-500/30">NEW</span>
                        )}
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-400 truncate max-w-[160px] mt-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{tx.location.city}, {tx.location.country}</span>
                        {tx.location.isNewLocation && (
                          <span className="px-1.5 py-0.2 bg-rose-500/20 text-rose-300 text-[9px] rounded font-extrabold border border-rose-500/30">GEO</span>
                        )}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusBadge.className}`}>
                        {statusBadge.label}
                      </span>
                    </td>

                    {/* Timestamp */}
                    <td className="py-3.5 px-4 text-[11px] text-slate-400 font-mono whitespace-nowrap">
                      {formatTimeAgo(tx.timestamp)}
                    </td>

                    {/* Action Button */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        id={`btn-investigate-${tx.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTransaction(tx);
                        }}
                        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-cyan-500 hover:text-slate-950 text-cyan-300 font-extrabold text-xs transition active:scale-95 border border-cyan-800/40 hover:border-cyan-400 shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Info */}
      <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <div className="font-mono">
          Displaying <strong className="text-white">{sortedTransactions.length}</strong> active forensic records
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
          <span className="inline-flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>Critical (≥85)</span>
          </span>
          <span className="inline-flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>High (65-84)</span>
          </span>
          <span className="inline-flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span>Medium (35-64)</span>
          </span>
          <span className="inline-flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Low (0-34)</span>
          </span>
        </div>
      </div>

    </div>
  );
};


