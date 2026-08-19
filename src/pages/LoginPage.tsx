import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Zap, 
  ShieldAlert, 
  CheckCircle2, 
  AlertCircle,
  Smartphone,
  Sliders
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, loginAsDemoRole } = useAuth();
  const { showToast } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/analyst/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!email || !password) {
      setFormError('Please enter both email address and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email, password);
      showToast({
        type: 'success',
        title: 'Authentication Successful',
        message: 'Welcome back! JWT session token granted.'
      });
      navigate(from, { replace: true });
    } catch (err: any) {
      setFormError(err.message || 'Invalid credentials. Try our one-click demo profiles.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemo = async (targetRole: UserRole) => {
    setIsSubmitting(true);
    try {
      await loginAsDemoRole(targetRole);
      showToast({
        type: 'success',
        title: `Signed in as ${targetRole}`,
        message: 'Authenticated with demo session profile.'
      });
      if (targetRole === 'ADMIN') navigate('/admin/dashboard');
      else if (targetRole === 'CUSTOMER') navigate('/customer/dashboard');
      else navigate('/analyst/dashboard');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 backdrop-blur-xl">
        
        {/* Left Side: Branding & Security Illustration */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950/40 p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800 relative overflow-hidden">
          
          {/* Subtle glow */}
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div>
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20 border border-cyan-400/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-black text-white text-lg tracking-tight">
                TrustPay<span className="text-cyan-400">.AI</span>
              </span>
            </Link>

            <div className="mt-8 space-y-3">
              <span className="px-2.5 py-1 rounded-md bg-cyan-950 text-cyan-300 text-[11px] font-mono font-bold border border-cyan-800/40">
                FRAUD INTELLIGENCE GATEWAY
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                Autonomous Defense for Digital Payments
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Sign in to access your real-time risk console, live transaction telemetry, and GenAI forensic assistant.
              </p>
            </div>
          </div>

          {/* Quick Security Metric Highlights */}
          <div className="my-8 space-y-3">
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Zero Trust Gateway</div>
                <div className="text-[10px] text-slate-400 font-mono">384-bit JWT cryptographic validation</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Sub-50ms Risk Engine</div>
                <div className="text-[10px] text-slate-400 font-mono">Real-time heuristic & behavioral scoring</div>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 font-mono">
            Powered by Spring Boot 3.3.x & MongoDB
          </div>

        </div>

        {/* Right Side: Login Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-slate-950/60">
          
          <div className="max-w-md w-full mx-auto space-y-6">
            
            <div>
              <h3 className="text-2xl font-black text-white tracking-tight">
                Account Sign In
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Enter your credentials or pick an instant role preset below.
              </p>
            </div>

            {/* One-Click Role Presets */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                One-Click Demo Sign In:
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo('FRAUD_ANALYST')}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 text-xs font-bold transition flex flex-col items-center space-y-1 shadow-md shadow-cyan-950/30"
                >
                  <ShieldAlert className="w-4 h-4 text-cyan-400" />
                  <span>Analyst</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemo('ADMIN')}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 text-xs font-bold transition flex flex-col items-center space-y-1 shadow-md shadow-amber-950/30"
                >
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Admin</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemo('CUSTOMER')}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition flex flex-col items-center space-y-1 shadow-md shadow-emerald-950/30"
                >
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span>Customer</span>
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-800 w-full" />
              <span className="bg-slate-950 px-3 text-[10px] font-mono text-slate-400 uppercase">
                Or sign in manually
              </span>
            </div>

            {/* Error Banner */}
            {formError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. ananya.verma@trustpay.ai"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300">
                    Password
                  </label>
                  <a href="#" className="text-[11px] text-cyan-400 hover:text-cyan-300">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="remember-me"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/20"
                />
                <label htmlFor="remember-me" className="text-xs text-slate-400 cursor-pointer">
                  Remember this device for 30 days
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 border border-cyan-400/30 flex items-center justify-center space-x-2 transition disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Sign In to Platform</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

            <div className="text-center pt-2">
              <span className="text-xs text-slate-400">
                Don't have an account?{' '}
                <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-bold">
                  Create Account
                </Link>
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
