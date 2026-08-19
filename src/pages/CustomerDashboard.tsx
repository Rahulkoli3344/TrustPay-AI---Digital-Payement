import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Smartphone, 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Zap, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Snowflake, 
  RefreshCw, 
  ArrowUpRight,
  CreditCard,
  KeyRound
} from 'lucide-react';
import { RiskBadge } from '../components/common/RiskBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { StatCard } from '../components/common/StatCard';
import { SkeletonTable } from '../components/common/SkeletonLoader';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Transaction } from '../types';
import { transactionsApi } from '../services/api';

export const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useNotifications();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFrozen, setIsFrozen] = useState(false);
  const navigate = useNavigate();

  const fetchCustomerTransactions = async () => {
    setIsLoading(true);
    try {
      const res = await transactionsApi.getAll({ limit: 8 });
      if (res.data) {
        setTransactions(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomerTransactions();
  }, []);

  const handleToggleFreeze = () => {
    const newState = !isFrozen;
    setIsFrozen(newState);
    showToast({
      type: newState ? 'critical' : 'success',
      title: newState ? 'Account Frozen' : 'Account Active',
      message: newState
        ? 'Your payment cards and UPI handles are temporarily locked for security.'
        : 'Your account has been reactivated. Normal transactions permitted.'
    });
  };

  const handleReportFraud = () => {
    showToast({
      type: 'warning',
      title: 'Incident Submitted',
      message: 'Fraud Investigation Team notified. A representative will contact you shortly.'
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-800/50">
              CUSTOMER PORTAL
            </span>
            <span className="text-xs text-slate-400 font-mono">Welcome back, {user?.name || 'Rahul'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Account Security & Payments
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage your payment cards, monitor real-time transaction trust scores, and report anomalies.
          </p>
        </div>

        {/* Emergency Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleReportFraud}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-300 hover:text-amber-200 text-xs font-bold transition flex items-center space-x-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>Report Suspicious</span>
          </button>

          <button
            onClick={handleToggleFreeze}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              isFrozen
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/20 animate-pulse'
                : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/20'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5" />
            <span>{isFrozen ? 'Account Frozen (Unlock)' : 'Freeze Account'}</span>
          </button>
        </div>
      </div>

      {/* Account Security Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Security Score */}
        <StatCard
          title="Account Security Score"
          value={isFrozen ? 'LOCKED' : '94 / 100'}
          subtitle="Biometrics & 2FA Active"
          icon={ShieldCheck}
          accentColor="emerald"
        />

        {/* 2FA Protection */}
        <StatCard
          title="Step-Up 2FA"
          value="ENFORCED"
          subtitle="SMS & TOTP Authenticator"
          icon={KeyRound}
          accentColor="cyan"
        />

        {/* Trusted Devices */}
        <StatCard
          title="Trusted Devices"
          value="2 Active"
          subtitle="iPhone 15 Pro, MacBook Pro"
          icon={Smartphone}
          accentColor="blue"
        />

        {/* Protected Balance */}
        <StatCard
          title="Protected Wallet Balance"
          value="₹145,200"
          subtitle="Zero-liability guarantee"
          icon={CreditCard}
          accentColor="purple"
        />

      </div>

      {/* Account Freeze Banner if frozen */}
      {isFrozen && (
        <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center justify-between animate-in fade-in">
          <div className="flex items-center space-x-3">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            <div>
              <strong className="text-white block">Account Is Currently In Emergency Lockdown</strong>
              <span>All outgoing UPI transfers, ATM withdrawals, and card checkouts are paused.</span>
            </div>
          </div>
          <button
            onClick={handleToggleFreeze}
            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
          >
            Unlock Now
          </button>
        </div>
      )}

      {/* Recent Activity Table */}
      <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Recent Transaction History
            </h3>
            <p className="text-xs text-slate-400">
              Transactions protected by TrustPay AI autonomous risk engine.
            </p>
          </div>

          <button
            onClick={fetchCustomerTransactions}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {isLoading ? (
          <SkeletonTable rows={5} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-3">Transaction ID</th>
                  <th className="py-3 px-3">Merchant</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Method</th>
                  <th className="py-3 px-3">Location</th>
                  <th className="py-3 px-3 text-center">Safety Score</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {transactions.map((tx) => (
                  <tr
                    key={tx.id}
                    onClick={() => navigate(`/transactions/${tx.id}`)}
                    className="hover:bg-slate-800/40 transition cursor-pointer"
                  >
                    <td className="py-3.5 px-3 font-mono font-bold text-cyan-400">
                      {tx.id}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-white">{tx.merchantName}</div>
                      <div className="text-[10px] text-slate-400">{tx.merchantCategory}</div>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold text-white text-sm">
                      ₹{tx.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                        {tx.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-slate-300">
                      {tx.location.city}, {tx.location.country}
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono font-black">
                      <span className={`text-sm ${
                        tx.riskScore > 60 ? 'text-rose-400' : 'text-emerald-400'
                      }`}>
                        {100 - tx.riskScore}
                      </span>
                      <span className="text-[10px] text-slate-500">/100</span>
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusBadge status={tx.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/transactions/${tx.id}`);
                        }}
                        className="p-1.5 rounded-lg bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600/40"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
