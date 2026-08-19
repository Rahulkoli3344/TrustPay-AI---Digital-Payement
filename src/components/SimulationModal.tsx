import React, { useState } from 'react';
import { 
  X, 
  Zap, 
  ShieldAlert, 
  ShieldCheck, 
  Smartphone, 
  MapPin, 
  Clock, 
  DollarSign, 
  User, 
  Send,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { PaymentMethod, UserProfile } from '../types';

interface SimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: UserProfile[];
  onSimulate: (payload: any) => Promise<void>;
  currency: 'INR' | 'USD';
}

const PRESET_SCENARIOS = [
  {
    id: 'ATO_ATTACK',
    title: '🚨 Account Takeover (ATO) & Crypto P2P',
    riskExpected: 'CRITICAL (Score: 91)',
    description: 'High amount (₹85,000) from an unverified Linux Headless device via Romanian Tor IP with multiple failed PIN attempts.',
    data: {
      amount: 85000,
      paymentMethod: 'UPI' as PaymentMethod,
      merchantName: 'CoinXchange P2P Express',
      merchantCategory: 'Crypto / Digital Assets (MCC 6051)',
      device: {
        deviceId: 'DEV-UNKNOWN-99',
        deviceName: 'Linux Chrome Headless (Generic PC)',
        ipAddress: '185.220.101.42',
        userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
        isNewDevice: true,
        os: 'Linux',
        browser: 'Chrome 128 (Automated)',
        fingerprintHash: 'fp_9a87f1c2d3',
        isVpnOrProxy: true
      },
      location: {
        city: 'Bucharest',
        country: 'Romania',
        lat: 44.4268,
        lng: 26.1025,
        isNewLocation: true,
        ipCity: 'Bucharest',
        ipCountry: 'Romania',
        distanceKmFromLastTx: 6100,
        speedKmPerHour: 12200
      },
      velocityMetrics: {
        txCountLast10Min: 4,
        totalAmountLast1Hour: 112000,
        failedAuthAttemptsBeforeTx: 3,
        sameMerchantTxLast24h: 3
      }
    }
  },
  {
    id: 'BENIGN_UPI',
    title: '✅ Legitimate Daily UPI Payment',
    riskExpected: 'LOW (Score: 12)',
    description: 'Normal coffee purchase (₹450) from user’s primary iPhone in their home city with zero prior failures.',
    data: {
      amount: 450,
      paymentMethod: 'UPI' as PaymentMethod,
      merchantName: 'Blue Tokai Roasters',
      merchantCategory: 'Food & Beverage',
      device: {
        deviceId: 'DEV-1',
        deviceName: 'iPhone 15 Pro (Personal)',
        ipAddress: '152.58.19.12',
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5)',
        isNewDevice: false,
        os: 'iOS 17',
        browser: 'Mobile Safari',
        fingerprintHash: 'fp_iph_15',
        isVpnOrProxy: false
      },
      location: {
        city: 'Mumbai',
        country: 'India',
        lat: 19.0760,
        lng: 72.8777,
        isNewLocation: false,
        ipCity: 'Mumbai',
        ipCountry: 'India'
      },
      velocityMetrics: {
        txCountLast10Min: 1,
        totalAmountLast1Hour: 450,
        failedAuthAttemptsBeforeTx: 0,
        sameMerchantTxLast24h: 1
      }
    }
  },
  {
    id: 'IMPOSSIBLE_TRAVEL',
    title: '✈️ Impossible Travel Anomaly',
    riskExpected: 'HIGH (Score: 78)',
    description: 'Card charge in London 20 minutes after Mumbai transaction (requires >15,000 km/h flight speed).',
    data: {
      amount: 38000,
      paymentMethod: 'CREDIT_CARD' as PaymentMethod,
      merchantName: 'Harrods Luxury Retail',
      merchantCategory: 'Luxury Goods & Apparel',
      device: {
        deviceId: 'DEV-NEW-88',
        deviceName: 'MacBook Air (London IP)',
        ipAddress: '82.165.197.1',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        isNewDevice: true,
        os: 'macOS',
        browser: 'Safari',
        fingerprintHash: 'fp_mac_lon',
        isVpnOrProxy: false
      },
      location: {
        city: 'London',
        country: 'United Kingdom',
        lat: 51.5074,
        lng: -0.1278,
        isNewLocation: true,
        ipCity: 'London',
        ipCountry: 'United Kingdom',
        distanceKmFromLastTx: 7200,
        speedKmPerHour: 15400
      },
      velocityMetrics: {
        txCountLast10Min: 2,
        totalAmountLast1Hour: 38000,
        failedAuthAttemptsBeforeTx: 0,
        sameMerchantTxLast24h: 1
      }
    }
  },
  {
    id: 'CARD_TESTING',
    title: '🤖 Card Testing Micro-Bursts (BIN Attack)',
    riskExpected: 'CRITICAL (Score: 88)',
    description: 'Sequence of 6 rapid micro charges from unknown IP bot verifying stolen card validity.',
    data: {
      amount: 150,
      paymentMethod: 'CREDIT_CARD' as PaymentMethod,
      merchantName: 'Steam Digital Games Store',
      merchantCategory: 'Digital Goods / Gaming',
      device: {
        deviceId: 'DEV-BOT-01',
        deviceName: 'Python Requests Client',
        ipAddress: '194.26.29.112',
        userAgent: 'Python/3.11 aiohttp/3.8.4',
        isNewDevice: true,
        os: 'Linux',
        browser: 'Bot / Non-browser',
        fingerprintHash: 'fp_bot_py',
        isVpnOrProxy: true
      },
      location: {
        city: 'Frankfurt',
        country: 'Germany',
        lat: 50.1109,
        lng: 8.6821,
        isNewLocation: true,
        ipCity: 'Frankfurt',
        ipCountry: 'Germany',
        distanceKmFromLastTx: 6500,
        speedKmPerHour: 13000
      },
      velocityMetrics: {
        txCountLast10Min: 6,
        totalAmountLast1Hour: 900,
        failedAuthAttemptsBeforeTx: 4,
        sameMerchantTxLast24h: 6
      }
    }
  }
];

export const SimulationModal: React.FC<SimulationModalProps> = ({
  isOpen,
  onClose,
  users,
  onSimulate,
  currency
}) => {
  const [selectedPreset, setSelectedPreset] = useState(PRESET_SCENARIOS[0]);
  const [selectedCustomerId, setSelectedCustomerId] = useState(users[0]?.id || 'USR-801');
  const [amount, setAmount] = useState<number>(PRESET_SCENARIOS[0].data.amount);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PRESET_SCENARIOS[0].data.paymentMethod);
  const [merchantName, setMerchantName] = useState(PRESET_SCENARIOS[0].data.merchantName);
  const [isSimulating, setIsSimulating] = useState(false);

  if (!isOpen) return null;

  const handleApplyPreset = (preset: typeof PRESET_SCENARIOS[0]) => {
    setSelectedPreset(preset);
    setAmount(preset.data.amount);
    setPaymentMethod(preset.data.paymentMethod);
    setMerchantName(preset.data.merchantName);
  };

  const handleExecuteSimulation = async () => {
    setIsSimulating(true);
    const payload = {
      ...selectedPreset.data,
      customerId: selectedCustomerId,
      amount: Number(amount),
      paymentMethod,
      merchantName
    };
    await onSimulate(payload);
    setIsSimulating(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl text-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Live Transaction & Fraud Vector Simulator
              </h3>
              <p className="text-xs text-slate-400">
                Trigger real-time telemetry, anomaly scoring, and AI threat analysis
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Selector */}
        <div className="py-4 space-y-3">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Select Fraud Vector / Benign Template:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRESET_SCENARIOS.map((preset) => {
              const isSelected = selectedPreset.id === preset.id;
              return (
                <div
                  key={preset.id}
                  onClick={() => handleApplyPreset(preset)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                    isSelected
                      ? 'bg-blue-950/40 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="truncate">{preset.title}</span>
                  </div>
                  <div className="text-[10px] text-amber-400 font-semibold mt-1">
                    Expected: {preset.riskExpected}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                    {preset.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Details */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            
            {/* Customer */}
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Target Customer Account:</label>
              <select
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500"
              >
                {users.filter(u => u.role === 'customer').map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} (Avg Tx: ₹{u.avgTxAmount.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Transaction Amount (₹):</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-bold focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Payment Rail / Method:</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="UPI">UPI Instant Pay</option>
                <option value="CREDIT_CARD">Credit Card (3DS)</option>
                <option value="DEBIT_CARD">Debit Card</option>
                <option value="NET_BANKING">Net Banking</option>
                <option value="CRYPTO_P2P">Crypto P2P Escrow</option>
                <option value="INTERNATIONAL_WIRE">Cross-Border Wire</option>
              </select>
            </div>

            {/* Merchant */}
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Merchant / Recipient:</label>
              <input
                type="text"
                value={merchantName}
                onChange={(e) => setMerchantName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

          </div>

          {/* Telemetry Preview Pill */}
          <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
            <div>Device: <strong className="text-slate-200">{selectedPreset.data.device.deviceName}</strong></div>
            <div>IP Origin: <strong className="text-slate-200">{selectedPreset.data.location.city}, {selectedPreset.data.location.country}</strong></div>
            <div>Velocity: <strong className="text-slate-200">{selectedPreset.data.velocityMetrics.txCountLast10Min} txs in 10m</strong></div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-5 border-t border-slate-800 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-semibold transition"
          >
            Cancel
          </button>
          <button
            id="btn-confirm-simulate"
            onClick={handleExecuteSimulation}
            disabled={isSimulating}
            className="flex items-center space-x-2 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSimulating ? 'Evaluating...' : 'Inject & Process Transaction'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
