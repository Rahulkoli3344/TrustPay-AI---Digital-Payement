import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Sliders, 
  Users, 
  History, 
  Activity, 
  Cpu, 
  Database, 
  Zap, 
  TrendingUp, 
  ArrowUpRight,
  RefreshCw,
  Lock
} from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { analyticsApi, rulesApi, usersApi } from '../services/api';
import { FraudRule, User, SystemStats } from '../types';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [rules, setRules] = useState<FraudRule[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const fetchAdminOverview = async () => {
    setIsLoading(true);
    try {
      const [statsRes, rulesRes, usersRes] = await Promise.all([
        analyticsApi.getDashboardStats(),
        rulesApi.getAll(),
        usersApi.getAll()
      ]);
      if (statsRes.data) setStats(statsRes.data);
      if (rulesRes.data) setRules(rulesRes.data);
      if (usersRes.data) setUsers(usersRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminOverview();
  }, []);

  const activeRulesCount = rules.filter(r => r.enabled).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 text-[10px] font-mono font-bold border border-amber-800/50">
              SYSTEM CONTROL PLANE
            </span>
            <span className="text-xs text-slate-400 font-mono">Cluster: prod-asia-south1 (Healthy)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Platform Administration & Governance
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            System performance telemetry, rule configurations, RBAC accounts, and immutable audit logs.
          </p>
        </div>

        <button
          onClick={fetchAdminOverview}
          className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Admin KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Fraud Rules"
          value={`${activeRulesCount} / ${rules.length || 6}`}
          subtitle="Heuristic Engine Active"
          icon={Sliders}
          accentColor="cyan"
          onClick={() => navigate('/admin/fraud-rules')}
        />

        <StatCard
          title="Registered Users"
          value={users.length || 14}
          subtitle="Customers, Analysts, Admins"
          icon={Users}
          accentColor="blue"
          onClick={() => navigate('/admin/users')}
        />

        <StatCard
          title="Gateway Throughput"
          value="1,420 TPS"
          subtitle="Sub-40ms P99 Latency"
          icon={Cpu}
          accentColor="emerald"
        />

        <StatCard
          title="Security Audit Records"
          value="8,492"
          subtitle="100% Immutable SHA-256"
          icon={History}
          accentColor="purple"
          onClick={() => navigate('/admin/audit-logs')}
        />
      </div>

      {/* Admin Modules Quick Launch */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Fraud Rules Configurator */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-6 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition">
          <div>
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit mb-4">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              Fraud Rules Engine
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Configure risk scoring heuristics, adjust penalty weight coefficients, enable or test new rules in sandbox.
            </p>
          </div>
          <Link
            to="/admin/fraud-rules"
            className="mt-6 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-cyan-600/20 text-cyan-300 text-xs font-bold border border-slate-800 hover:border-cyan-500/40 flex items-center justify-between transition"
          >
            <span>Manage Rules ({rules.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* User RBAC */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-6 shadow-xl flex flex-col justify-between hover:border-blue-500/40 transition">
          <div>
            <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 w-fit mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              User & Role Management (RBAC)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Provision analyst credentials, assign SOC tier roles, enforce mandatory 2FA, and suspend compromised profiles.
            </p>
          </div>
          <Link
            to="/admin/users"
            className="mt-6 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-blue-600/20 text-blue-300 text-xs font-bold border border-slate-800 hover:border-blue-500/40 flex items-center justify-between transition"
          >
            <span>Manage Users ({users.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Immutable Audit Trail */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-6 shadow-xl flex flex-col justify-between hover:border-purple-500/40 transition">
          <div>
            <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit mb-4">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">
              Audit Logs & Compliance Trail
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Inspect timestamped activity records for every rule modification, analyst investigation resolution, and SAR export.
            </p>
          </div>
          <Link
            to="/admin/audit-logs"
            className="mt-6 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-purple-600/20 text-purple-300 text-xs font-bold border border-slate-800 hover:border-purple-500/40 flex items-center justify-between transition"
          >
            <span>View Full Audit Trail</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </div>
  );
};
