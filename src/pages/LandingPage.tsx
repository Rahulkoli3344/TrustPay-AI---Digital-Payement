import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Zap, 
  Activity, 
  Bot, 
  BookOpen, 
  BarChart3, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  ShieldAlert, 
  Sliders, 
  FileText, 
  Layers, 
  Globe, 
  Smartphone, 
  ChevronRight,
  TrendingUp,
  Cpu,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LandingPage: React.FC = () => {
  const { loginAsDemoRole } = useAuth();
  const navigate = useNavigate();

  const handleQuickDemo = async (role: 'FRAUD_ANALYST' | 'ADMIN' | 'CUSTOMER') => {
    await loginAsDemoRole(role);
    if (role === 'ADMIN') navigate('/admin/dashboard');
    else if (role === 'CUSTOMER') navigate('/customer/dashboard');
    else navigate('/analyst/dashboard');
  };

  const featureCards = [
    {
      icon: Activity,
      title: 'Real-Time Detection',
      description: 'Detect suspicious transactions as they happen with sub-50ms latency scoring across high-velocity digital payment streams.',
      accent: 'cyan'
    },
    {
      icon: Zap,
      title: 'AI Risk Scoring',
      description: 'Automatically calculate transaction risk scores (0–100) combining heuristic behavioral engines with multi-vector anomaly detection.',
      accent: 'blue'
    },
    {
      icon: ShieldAlert,
      title: 'Fraud Alerts',
      description: 'Instantly notify analysts about suspicious account takeovers, velocity surges, impossible travel, and proxy bypasses.',
      accent: 'rose'
    },
    {
      icon: Bot,
      title: 'AI Investigation',
      description: 'Understand why a transaction was flagged with conversational natural language root-cause analysis and Gemini 3.7 Flash forensics.',
      accent: 'purple'
    },
    {
      icon: BookOpen,
      title: 'RAG Knowledge Assistant',
      description: 'Ask questions about RBI regulations, PCI-DSS compliance, internal fraud SOPs, and SAR filing procedures with source citations.',
      accent: 'emerald'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Monitor emerging fraud patterns, geographical heatmaps, device fingerprint distributions, and prevention ROI through interactive charts.',
      accent: 'amber'
    }
  ];

  const workflowSteps = [
    { step: '01', title: 'Transaction Ingestion', desc: 'Customer initiates payment via UPI, Card, Net Banking, or Wire gateway.', icon: Smartphone },
    { step: '02', title: 'Behavior Analysis', desc: 'Baseline spending volume, past merchant interactions, and location history verified.', icon: Layers },
    { step: '03', title: 'Fraud Rules Engine', desc: 'Deterministic heuristic conditions (Velocity, IP Blacklist, Amount Spikes) evaluated.', icon: Sliders },
    { step: '04', title: 'Risk Scoring (0-100)', desc: 'Weighted score and semantic category (Low, Medium, High, Critical) computed.', icon: Cpu },
    { step: '05', title: 'AI Investigation', desc: 'GenAI summarizes root causes and cross-checks with RAG regulatory policies.', icon: Bot },
    { step: '06', title: 'Autonomous Decision', desc: 'Auto-Approve, Challenge with Step-Up 2FA, or Block with Audit Log creation.', icon: ShieldCheck }
  ];

  const securityFeatures = [
    { title: 'JWT Authentication', desc: 'Stateless 384-bit cryptographic tokens with granular role-based expiry.', icon: Lock },
    { title: 'Role-Based Access (RBAC)', desc: 'Strict separation of Customer, Fraud Analyst, and Compliance Admin privileges.', icon: ShieldCheck },
    { title: 'Secure REST APIs', desc: 'Spring Boot 3.3.x production gateways with input sanitation and rate-limiting.', icon: Activity },
    { title: 'Immutable Audit Logging', desc: 'Every analyst triage decision, status update, and rule tweak logged permanently.', icon: FileText },
    { title: 'Transaction Monitoring', desc: 'Deep device fingerprinting, canvas hash analysis, and ASN proxy detection.', icon: Globe },
    { title: 'Risk Intelligence', desc: 'Real-time prevention rate exceeding 99.4% with minimal false positives.', icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-white">
      
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20 border border-cyan-400/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-white text-lg tracking-tight">
              TrustPay<span className="text-cyan-400">.AI</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-xs font-semibold text-slate-300">
            <a href="#features" className="hover:text-cyan-400 transition">Features</a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition">How It Works</a>
            <a href="#security" className="hover:text-cyan-400 transition">Security Architecture</a>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition"
            >
              Log In
            </Link>
            <Link
              to="/analyst/dashboard"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/20 border border-cyan-400/30 transition"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/50 text-cyan-300 text-xs font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>Next-Gen Enterprise Payment Defense</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Secure Every Transaction with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">AI</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                TrustPay AI combines intelligent fraud detection, real-time risk scoring and AI-powered investigation to protect digital payments from evolving threats.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Link
                  to="/analyst/dashboard"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 border border-cyan-400/40 flex items-center justify-center space-x-2 group transition"
                >
                  <span>Explore Platform</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/register"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-sm border border-slate-800 hover:border-slate-700 flex items-center justify-center transition"
                >
                  Get Started Free
                </Link>
              </div>

              {/* Quick Demo Role Launchers */}
              <div className="pt-4 border-t border-slate-800/80">
                <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mb-2.5">
                  Instant Demo Sandbox (One-Click Sign-In):
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <button
                    onClick={() => handleQuickDemo('FRAUD_ANALYST')}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-800/40 text-xs font-semibold flex items-center space-x-1.5 transition"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Fraud Analyst HQ</span>
                  </button>
                  <button
                    onClick={() => handleQuickDemo('ADMIN')}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-800/40 text-xs font-semibold flex items-center space-x-1.5 transition"
                  >
                    <Sliders className="w-3.5 h-3.5 text-amber-400" />
                    <span>Admin Rule Engine</span>
                  </button>
                  <button
                    onClick={() => handleQuickDemo('CUSTOMER')}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-800/40 text-xs font-semibold flex items-center space-x-1.5 transition"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Customer Portal</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Right Visual: Realistic Cyber Fraud Intelligence Dashboard with Floating Cards */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 p-5 sm:p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur-xl">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="text-xs font-mono text-slate-400 ml-2">trustpay-soc-monitor.ai</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-800/40">
                    LIVE INGESTION
                  </span>
                </div>

                {/* Dashboard Metrics Mockup */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Total Volume</span>
                    <div className="text-xl font-extrabold text-white font-mono mt-1">₹24.8M</div>
                    <span className="text-[10px] text-emerald-400 font-semibold">+14.2% today</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Fraud Prevented</span>
                    <div className="text-xl font-extrabold text-cyan-400 font-mono mt-1">₹3.2M</div>
                    <span className="text-[10px] text-cyan-400 font-semibold">99.4% accuracy</span>
                  </div>
                </div>

                {/* Wave / Pulse representation */}
                <div className="mt-4 p-4 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-300">Active Threat Stream</span>
                    <span className="text-rose-400 font-mono font-bold">12 Intercepts / min</span>
                  </div>
                  <div className="h-16 flex items-end justify-between space-x-1 pt-2">
                    {[35, 60, 45, 80, 20, 91, 40, 75, 85, 30, 95, 65, 40, 88].map((val, idx) => (
                      <div
                        key={idx}
                        className={`w-full rounded-t transition-all ${
                          val > 80 ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' :
                          val > 50 ? 'bg-amber-500' : 'bg-cyan-500/60'
                        }`}
                        style={{ height: `${val}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Floating Cards requested by prompt */}
                
                {/* Floating Card 1: Risk Score 91 */}
                <div className="absolute -top-4 -right-4 sm:-right-6 p-3 rounded-2xl bg-slate-900/95 border border-rose-500/60 shadow-2xl shadow-rose-500/20 backdrop-blur-xl animate-bounce duration-1000 flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-400 font-mono">Threat Alert</div>
                    <div className="text-sm font-extrabold text-white font-mono">Risk Score 91 / 100</div>
                  </div>
                </div>

                {/* Floating Card 2: Transaction Blocked */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 p-3 rounded-2xl bg-slate-900/95 border border-emerald-500/60 shadow-2xl shadow-emerald-500/20 backdrop-blur-xl flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase text-slate-400 font-mono">Autonomous Action</div>
                    <div className="text-sm font-extrabold text-emerald-400 font-mono">Transaction Blocked</div>
                  </div>
                </div>

                {/* Floating Card 3: AI Threat Detected */}
                <div className="hidden sm:flex absolute -bottom-4 right-8 p-2.5 rounded-2xl bg-slate-900/95 border border-cyan-500/60 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl items-center space-x-2.5">
                  <Bot className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <span className="text-xs font-bold text-white font-mono">AI Threat Detected</span>
                </div>

                {/* Floating Card 4: ₹85,000 High Risk */}
                <div className="hidden sm:flex absolute top-1/2 -left-8 p-2.5 rounded-2xl bg-slate-900/95 border border-orange-500/60 shadow-2xl shadow-orange-500/20 backdrop-blur-xl items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-black text-white font-mono">₹85,000 High Risk</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6 Premium Features Section */}
      <section id="features" className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 text-xs font-mono font-bold border border-cyan-800/40">
              CORE CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Enterprise Fraud Defense Suite
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Engineered for fintechs, neobanks, and payment gateways handling high transaction volumes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureCards.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-3xl bg-slate-900/60 border border-slate-800/80 p-7 hover:border-cyan-500/50 hover:bg-slate-900/90 transition-all duration-200 shadow-lg shadow-black/20 group"
                >
                  <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How TrustPay Works: 6-Step Process Flowchart */}
      <section id="how-it-works" className="py-20 bg-slate-900/40 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="px-3 py-1 rounded-full bg-blue-950 text-blue-300 text-xs font-mono font-bold border border-blue-800/40">
              END-TO-END PIPELINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              How TrustPay AI Protects Every Payment
            </h2>
            <p className="text-slate-400 text-sm">
              Continuous sub-second verification from transaction initiation to analyst resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {workflowSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="relative rounded-3xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between hover:border-cyan-500/40 transition"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-black font-mono text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/50">
                        STEP {step.step}
                      </span>
                      <div className="p-2 rounded-xl bg-slate-800 text-slate-300">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-white mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {idx < 5 && (
                    <div className="mt-4 flex items-center space-x-1 text-[11px] font-mono text-cyan-400 font-semibold">
                      <span>Proceeds to Step 0{idx + 2}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Architecture Section */}
      <section id="security" className="py-20 bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 text-xs font-mono font-bold border border-emerald-800/40">
              ZERO TRUST SECURITY
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Built for Financial Security
            </h2>
            <p className="text-slate-400 text-sm">
              Engineered to meet stringent banking regulatory standards, PCI-DSS Level 1 compliance, and RBI cyber guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-900/40 border border-slate-800 p-6 flex items-start space-x-4 hover:border-emerald-500/40 transition"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">
                      {sec.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {sec.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Ready to Protect Your Payment Ecosystem?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Deploy TrustPay AI today with our drop-in REST APIs, Spring Boot microservices, and MongoDB backend.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/analyst/dashboard"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 border border-cyan-400/40 transition"
            >
              Launch Live Platform
            </Link>
            <Link
              to="/login"
              className="px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition"
            >
              Sign In to Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-950 border-t border-slate-900 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-slate-300">TrustPay AI Platform</span>
            <span>© 2026. All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-6 text-slate-400">
            <span>Spring Boot 3.3.x</span>
            <span>MongoDB Data Store</span>
            <span>Gemini 3.7 Flash GenAI</span>
            <span>384-Bit JWT Auth</span>
          </div>
        </div>
      </footer>

    </div>
  );
};
