import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  AlertOctagon, 
  FolderSearch, 
  Bot, 
  BarChart3, 
  Users, 
  Sliders, 
  ShieldCheck, 
  History, 
  Settings, 
  User, 
  LogOut,
  X,
  Sparkles,
  Zap,
  Lock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { role, user, logout } = useAuth();
  const navigate = useNavigate();

  const getDashboardRoute = () => {
    if (role === 'ADMIN') return '/admin/dashboard';
    if (role === 'CUSTOMER') return '/customer/dashboard';
    return '/analyst/dashboard';
  };

  const navItems = [
    { name: 'Dashboard', path: getDashboardRoute(), icon: LayoutDashboard },
    { name: 'Transactions', path: '/transactions', icon: Activity },
    { name: 'Alerts', path: '/alerts', icon: AlertOctagon, badge: '28' },
    { name: 'Investigations', path: '/investigations', icon: FolderSearch, badge: '16' },
    { name: 'AI Investigator', path: '/ai-investigator', icon: Bot, isAi: true },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  const adminItems = [
    { name: 'User Management', path: '/admin/users', icon: Users },
    { name: 'Fraud Rules', path: '/admin/fraud-rules', icon: Sliders },
    { name: 'Audit Logs', path: '/admin/audit-logs', icon: History },
    { name: 'System Settings', path: '/settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-slate-950/95 border-r border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:static lg:z-auto`}
      >
        {/* Brand & Mobile Close */}
        <div>
          <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800/80">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20 border border-cyan-400/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-base tracking-tight">
                  TrustPay<span className="text-cyan-400">.AI</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  RISK INTELLIGENCE
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="px-3 py-4 space-y-6 overflow-y-auto max-h-[calc(100vh-180px)]">
            
            {/* Main Section */}
            <div>
              <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                Threat Intelligence
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                          isActive
                            ? 'bg-gradient-to-r from-cyan-600/90 to-blue-600/90 text-white shadow-md shadow-cyan-500/20 font-bold border border-cyan-400/30'
                            : 'text-slate-300 hover:text-white hover:bg-slate-900/90'
                        }`
                      }
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                        <span>{item.name}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        {item.isAi && (
                          <span className="px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 text-[10px] font-extrabold border border-cyan-700/60 font-mono">
                            GEN-AI
                          </span>
                        )}
                        {item.badge && (
                          <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px] font-black">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            {/* Admin Section (Conditional or accessible for demo) */}
            <div>
              <div className="flex items-center justify-between px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                <span>Administration</span>
                {role !== 'ADMIN' && (
                  <span className="text-[9px] text-amber-400/80 font-normal">Admin View</span>
                )}
              </div>
              <nav className="space-y-1">
                {adminItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                          isActive
                            ? 'bg-gradient-to-r from-cyan-600/90 to-blue-600/90 text-white shadow-md shadow-cyan-500/20 font-bold border border-cyan-400/30'
                            : 'text-slate-300 hover:text-white hover:bg-slate-900/90'
                        }`
                      }
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                        <span>{item.name}</span>
                      </div>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

          </div>
        </div>

        {/* User Footer Profile & Logout */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/60">
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/80 border border-slate-800">
            <div 
              onClick={() => { navigate('/profile'); onClose(); }}
              className="flex items-center space-x-2.5 cursor-pointer flex-1 min-w-0"
            >
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                alt={user?.name || 'User'}
                className="w-8 h-8 rounded-lg object-cover border border-slate-700 shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-white truncate">
                  {user?.name || 'Analyst'}
                </span>
                <span className="text-[10px] text-cyan-400 font-mono uppercase truncate">
                  {role}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

      </aside>
    </>
  );
};
