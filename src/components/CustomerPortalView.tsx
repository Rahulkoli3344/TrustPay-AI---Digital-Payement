import React, { useState } from 'react';
import { 
  Wallet, 
  Send, 
  ShieldCheck, 
  ShieldAlert, 
  Smartphone, 
  Clock, 
  CheckCircle2, 
  Lock, 
  Unlock, 
  AlertTriangle,
  CreditCard,
  QrCode,
  ArrowUpRight,
  ArrowDownLeft,
  KeyRound,
  RefreshCw
} from 'lucide-react';
import { PaymentMethod, Transaction, UserProfile } from '../types';
import { formatExactCurrency, getRiskColor, getStatusBadge } from '../utils/formatters';

interface CustomerPortalViewProps {
  user: UserProfile;
  transactions: Transaction[];
  onMakePayment: (payload: any) => Promise<Transaction | void>;
  currency: 'INR' | 'USD';
}

export const CustomerPortalView: React.FC<CustomerPortalViewProps> = ({
  user,
  transactions,
  onMakePayment,
  currency
}) => {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('UPI');
  const [merchantCategory, setMerchantCategory] = useState('Groceries & Food');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCardFrozen, setIsCardFrozen] = useState(false);
  
  // Step-Up 2FA Challenge Simulation State
  const [stepUpPrompt, setStepUpPrompt] = useState<{
    tx: Transaction;
    otpInput: string;
  } | null>(null);

  const customerTxs = transactions.filter(t => t.customerId === user.id);
  const recentAlerts = customerTxs.filter(t => t.status === 'FLAGGED' || t.status === 'BLOCKED' || t.status === 'UNDER_REVIEW');

  const handleSendPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !amount || Number(amount) <= 0 || isProcessing) return;

    setIsProcessing(true);

    const payload = {
      customerId: user.id,
      amount: Number(amount),
      currency: 'INR',
      paymentMethod: method,
      merchantName: recipient,
      merchantCategory: merchantCategory,
      device: {
        deviceId: user.trustedDevices[0]?.deviceId || 'DEV-1',
        deviceName: user.trustedDevices[0]?.deviceName || 'Primary Mobile',
        ipAddress: '152.58.19.12',
        userAgent: 'TrustPay Native Mobile App v2.5',
        isNewDevice: false,
        os: 'iOS 17.5',
        browser: 'TrustPay App',
        fingerprintHash: 'fp_cust_trusted'
      },
      location: {
        city: user.homeLocation.city,
        country: user.homeLocation.country,
        lat: 19.0760,
        lng: 72.8777,
        isNewLocation: false,
        ipCity: user.homeLocation.city,
        ipCountry: user.homeLocation.country
      },
      velocityMetrics: {
        txCountLast10Min: 1,
        totalAmountLast1Hour: Number(amount),
        failedAuthAttemptsBeforeTx: 0,
        sameMerchantTxLast24h: 1
      }
    };

    const result = await onMakePayment(payload);
    setIsProcessing(false);

    if (result && (result.riskLevel === 'HIGH' || result.riskLevel === 'CRITICAL')) {
      // Trigger instant Step-up 2FA prompt for customer
      setStepUpPrompt({ tx: result, otpInput: '' });
    } else {
      setRecipient('');
      setAmount('');
    }
  };

  const handleVerifyStepUpOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stepUpPrompt) return;
    alert(`Step-up Biometric / OTP Challenge completed for ${stepUpPrompt.tx.id}. Your transaction is being reviewed securely.`);
    setStepUpPrompt(null);
    setRecipient('');
    setAmount('');
  };

  return (
    <div className="space-y-6">
      
      {/* Real-Time Security Alert Banner for Customer */}
      {recentAlerts.length > 0 && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/80 via-slate-900 to-amber-950/60 border border-rose-800/60 shadow-lg text-xs space-y-2 animate-in fade-in duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
              <ShieldAlert className="w-5 h-5 animate-pulse" />
              <span>TrustPay AI Security Guard: Suspicious Activity Detected</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-rose-900/80 text-rose-200 text-[10px] font-bold">
              {recentAlerts.length} Active Alert{recentAlerts.length > 1 ? 's' : ''}
            </span>
          </div>
          <p className="text-slate-300">
            Our neural fraud engine detected unusual transaction patterns on your account (e.g. <strong>{recentAlerts[0].id}</strong> for {formatExactCurrency(recentAlerts[0].amount, currency)}). Unrecognized devices and suspicious geolocations are blocked automatically.
          </p>
        </div>
      )}

      {/* Customer Header & Wallet Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Account Balance Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-tr from-emerald-950 via-slate-900 to-slate-900 border border-emerald-800/40 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Primary Checking Balance</span>
            <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold text-[10px]">
              KYC VERIFIED
            </span>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight mt-3">
            {formatExactCurrency(user.balance, currency)}
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-3 border-t border-slate-800">
            <span>UPI ID: <strong className="text-slate-200">{user.email.split('@')[0]}@trustpay</strong></span>
            <span>{user.homeLocation.city}, {user.homeLocation.country}</span>
          </div>
        </div>

        {/* Security & Card Freeze Toggle */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-bold uppercase tracking-wider text-slate-300">Account Protection</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-sm font-semibold text-white mt-2">
              Instant Kill-Switch & Card Shield
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Temporarily freeze all outbound UPI & Card charges with zero latency.
            </p>
          </div>

          <button
            onClick={() => setIsCardFrozen(!isCardFrozen)}
            className={`mt-4 flex items-center justify-center space-x-2 py-2 rounded-xl text-xs font-bold transition shadow-sm ${
              isCardFrozen 
                ? 'bg-rose-600 hover:bg-rose-500 text-white' 
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            {isCardFrozen ? (
              <>
                <Lock className="w-4 h-4" />
                <span>Account Frozen (Click to Unlock)</span>
              </>
            ) : (
              <>
                <Unlock className="w-4 h-4 text-emerald-400" />
                <span>Account Active (Click to Freeze)</span>
              </>
            )}
          </button>
        </div>

        {/* Trusted Device Registry */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Trusted Hardware Registry
          </div>
          <div className="space-y-2 text-xs">
            {user.trustedDevices.map((dev) => (
              <div key={dev.deviceId} className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2 truncate">
                  <Smartphone className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span className="truncate text-white font-medium">{dev.deviceName}</span>
                </div>
                {dev.isPrimary && (
                  <span className="px-1.5 py-0.2 bg-cyan-950 text-cyan-300 rounded text-[10px] font-bold border border-cyan-800">
                    PRIMARY
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Make Payment Form & Live Risk Analysis Check */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Send Money Form */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
          <div className="flex items-center space-x-2 font-bold text-white text-sm mb-1">
            <Send className="w-4 h-4 text-emerald-400" />
            <span>Make Instant Payment / Transfer</span>
          </div>
          <p className="text-xs text-slate-400 mb-4">
            Protected by real-time TrustPay AI Risk Engine
          </p>

          <form onSubmit={handleSendPayment} className="space-y-3.5 text-xs">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Payee / Merchant Name or VPA:</label>
              <input
                type="text"
                placeholder="e.g. Swiggy, Apex Electronics, or friend@upi"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                disabled={isCardFrozen}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="text-slate-300 font-semibold block mb-1">Amount (₹):</label>
              <input
                type="number"
                placeholder="e.g. 750 (or try ₹85,000 to test anomaly detection!)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={isCardFrozen}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-bold text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                required
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Your 30-day baseline avg: ₹{user.avgTxAmount.toLocaleString()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Method:</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                  disabled={isCardFrozen}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="UPI">UPI Instant</option>
                  <option value="CREDIT_CARD">Credit Card</option>
                  <option value="DEBIT_CARD">Debit Card</option>
                  <option value="NET_BANKING">Net Banking</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Category:</label>
                <select
                  value={merchantCategory}
                  onChange={(e) => setMerchantCategory(e.target.value)}
                  disabled={isCardFrozen}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Groceries & Food">Groceries & Food</option>
                  <option value="Consumer Electronics">Electronics</option>
                  <option value="Bill Payment">Bill Payment</option>
                  <option value="Peer to Peer (P2P)">P2P Transfer</option>
                  <option value="Crypto Exchange">Crypto Off-Ramp</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing || isCardFrozen || !recipient || !amount}
              className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-emerald-600/20 active:scale-98 transition flex items-center justify-center space-x-2"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Processing Security Verification...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Authorize Payment</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Customer's Personal Transaction History */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Your Payment Activity & Status History</h3>
              <span className="text-xs text-slate-400">{customerTxs.length} Transactions</span>
            </div>

            <div className="divide-y divide-slate-800/60 max-h-96 overflow-y-auto pr-1 text-xs">
              {customerTxs.length === 0 ? (
                <p className="py-8 text-center text-slate-500">No recent transactions recorded.</p>
              ) : (
                customerTxs.map((tx) => {
                  const statusBadge = getStatusBadge(tx.status);
                  const isSuspicious = tx.riskLevel === 'HIGH' || tx.riskLevel === 'CRITICAL';

                  return (
                    <div key={tx.id} className="py-3 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-xl ${
                          isSuspicious 
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' 
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        }`}>
                          {isSuspicious ? <ShieldAlert className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="font-semibold text-white flex items-center space-x-2">
                            <span>{tx.merchantName}</span>
                            <span className="text-[10px] text-slate-500 font-mono">({tx.id})</span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {new Date(tx.timestamp).toLocaleString()} • {tx.paymentMethod}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-bold text-white text-sm">
                          {formatExactCurrency(tx.amount, currency)}
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] border ${statusBadge.className} mt-0.5`}>
                          {statusBadge.label}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Simulated 2FA Modal Challenge */}
      {stepUpPrompt && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl text-slate-100 text-center animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mx-auto flex items-center justify-center mb-3">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Additional Verification Required</h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Because this payment of <strong>{formatExactCurrency(stepUpPrompt.tx.amount, currency)}</strong> is significantly higher than your typical spending (+{stepUpPrompt.tx.anomalyDeviationPercent}%), please confirm your identity via registered SIM OTP.
            </p>

            <form onSubmit={handleVerifyStepUpOTP} className="mt-5 space-y-3">
              <input
                type="text"
                maxLength={6}
                placeholder="Enter 6-Digit OTP (e.g. 742918)"
                value={stepUpPrompt.otpInput}
                onChange={(e) => setStepUpPrompt({ ...stepUpPrompt, otpInput: e.target.value })}
                className="w-full text-center tracking-widest text-lg font-mono font-bold bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                required
              />
              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                <span>Sent to: {user.phone}</span>
                <span className="text-amber-400">Resend in 24s</span>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow-lg shadow-amber-500/20"
              >
                Confirm Biometric / OTP Challenge
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
