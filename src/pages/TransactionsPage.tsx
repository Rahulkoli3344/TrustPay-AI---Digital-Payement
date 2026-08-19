import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  ChevronLeft, 
  ChevronRight, 
  SlidersHorizontal,
  ArrowUpDown,
  Smartphone,
  CreditCard,
  Building,
  ShieldAlert,
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { RiskBadge } from '../components/common/RiskBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { Transaction, PaymentMethod, RiskLevel, TransactionStatus } from '../types';
import { transactionsApi } from '../services/api';

export const TransactionsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedMethod, setSelectedMethod] = useState<string>('ALL');
  const [minAmount, setMinAmount] = useState<string>('');
  const [maxAmount, setMaxAmount] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const navigate = useNavigate();

  const fetchTransactions = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await transactionsApi.getAll({
        search: searchQuery || undefined,
        riskLevel: selectedRisk !== 'ALL' ? selectedRisk : undefined,
        status: selectedStatus !== 'ALL' ? selectedStatus : undefined,
        paymentMethod: selectedMethod !== 'ALL' ? selectedMethod : undefined,
        minAmount: minAmount ? Number(minAmount) : undefined,
        maxAmount: maxAmount ? Number(maxAmount) : undefined
      });
      if (res.data) {
        setTransactions(res.data);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch transaction records');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [selectedRisk, selectedStatus, selectedMethod]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTransactions();
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Customer', 'Email', 'Amount', 'Currency', 'Method', 'Merchant', 'RiskScore', 'RiskLevel', 'Status', 'Timestamp'];
    const rows = transactions.map(t => [
      t.id,
      `"${t.customerName}"`,
      t.customerEmail,
      t.amount,
      t.currency,
      t.paymentMethod,
      `"${t.merchantName}"`,
      t.riskScore,
      t.riskLevel,
      t.status,
      t.timestamp
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TrustPay_Transactions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Client-side search and pagination
  const filtered = transactions.filter(t => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.id.toLowerCase().includes(q) ||
      t.customerName.toLowerCase().includes(q) ||
      t.customerEmail.toLowerCase().includes(q) ||
      t.merchantName.toLowerCase().includes(q) ||
      t.location.city.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Transaction Monitoring
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time heuristic & behavioral inspection queue for all inbound payments.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCSV}
            className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center space-x-1.5 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={fetchTransactions}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 space-y-3">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Transaction ID (TXN-10245), Customer, Merchant, City..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition flex items-center space-x-2 ${
                showFilters || selectedRisk !== 'ALL' || selectedStatus !== 'ALL'
                  ? 'bg-cyan-950 border-cyan-500 text-cyan-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20"
            >
              Search
            </button>
          </div>
        </form>

        {/* Expanded Filters Drawer */}
        {showFilters && (
          <div className="pt-3 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 animate-in fade-in duration-150">
            {/* Risk Tier */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono mb-1 block">Risk Tier</label>
              <select
                value={selectedRisk}
                onChange={(e) => setSelectedRisk(e.target.value)}
                className="w-full p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="ALL">All Risk Levels</option>
                <option value="LOW">LOW Risk (0 - 30)</option>
                <option value="MEDIUM">MEDIUM Risk (31 - 60)</option>
                <option value="HIGH">HIGH Risk (61 - 80)</option>
                <option value="CRITICAL">CRITICAL Risk (81 - 100)</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono mb-1 block">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="ALL">All Statuses</option>
                <option value="APPROVED">Approved</option>
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="FLAGGED">Flagged</option>
                <option value="BLOCKED">Blocked</option>
                <option value="RESOLVED_LEGITIMATE">Resolved Safe</option>
                <option value="CONFIRMED_FRAUD">Confirmed Fraud</option>
              </select>
            </div>

            {/* Payment Method */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono mb-1 block">Payment Method</label>
              <select
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="w-full p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="ALL">All Payment Rails</option>
                <option value="UPI">UPI Instant</option>
                <option value="CREDIT_CARD">Credit Card</option>
                <option value="DEBIT_CARD">Debit Card</option>
                <option value="NET_BANKING">Net Banking</option>
                <option value="CRYPTO_P2P">Crypto P2P</option>
                <option value="INTERNATIONAL_WIRE">International Wire</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedRisk('ALL');
                  setSelectedStatus('ALL');
                  setSelectedMethod('ALL');
                  setSearchQuery('');
                }}
                className="w-full p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-bold transition"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {error && <ErrorState message={error} onRetry={fetchTransactions} />}

      {/* Table Container */}
      {isLoading ? (
        <SkeletonTable rows={8} />
      ) : paginated.length === 0 ? (
        <EmptyState
          title="No Transactions Found"
          description="No transactions match your current search and filter criteria."
          actionText="Clear All Filters"
          onAction={() => {
            setSelectedRisk('ALL');
            setSelectedStatus('ALL');
            setSelectedMethod('ALL');
            setSearchQuery('');
          }}
        />
      ) : (
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 shadow-xl overflow-hidden">
          
          {/* Desktop Table View */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Transaction ID</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Payment Rail</th>
                  <th className="py-3.5 px-4">Merchant</th>
                  <th className="py-3.5 px-4">Location & Device</th>
                  <th className="py-3.5 px-4 text-center">Risk Score</th>
                  <th className="py-3.5 px-4">Risk Tier</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {paginated.map((tx) => (
                  <tr
                    key={tx.id}
                    onClick={() => navigate(`/transactions/${tx.id}`)}
                    className="hover:bg-slate-800/40 transition cursor-pointer group"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-cyan-400">
                      {tx.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white">{tx.customerName}</div>
                      <div className="text-[10px] text-slate-400">{tx.customerEmail}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white text-sm">
                      ₹{tx.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] font-bold">
                        {tx.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-slate-200 font-semibold truncate max-w-[140px]">
                        {tx.merchantName}
                      </div>
                      <div className="text-[10px] text-slate-400">{tx.merchantCategory}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">
                      <div>{tx.location.city}, {tx.location.country}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{tx.device.deviceName}</div>
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono font-black">
                      <span className={`text-sm ${
                        tx.riskScore >= 80 ? 'text-rose-400' :
                        tx.riskScore >= 60 ? 'text-orange-400' :
                        tx.riskScore >= 30 ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        {tx.riskScore}
                      </span>
                      <span className="text-[10px] text-slate-500">/100</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <RiskBadge level={tx.riskLevel} size="sm" />
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={tx.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/transactions/${tx.id}`);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 font-bold text-xs border border-cyan-500/30 transition flex items-center space-x-1 ml-auto"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="p-4 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Showing <span className="text-white font-bold">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-white font-bold">{Math.min(currentPage * itemsPerPage, filtered.length)}</span> of <span className="text-white font-bold">{filtered.length}</span> transactions
            </span>

            <div className="flex items-center space-x-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="text-xs font-mono text-slate-300 px-2">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
