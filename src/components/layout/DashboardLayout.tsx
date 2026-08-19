import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useNotifications } from '../../context/NotificationContext';
import { ShieldAlert, Zap, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { SimulationModal } from '../SimulationModal';
import { RAGKnowledgeModal } from '../RAGKnowledgeModal';
import { useAuth } from '../../context/AuthContext';
import { transactionsApi } from '../../services/api';

export const DashboardLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);
  const [isKnowledgeOpen, setIsKnowledgeOpen] = useState(false);
  const { toasts, removeToast, showToast } = useNotifications();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSimulateTransaction = async (data: any) => {
    try {
      const res = await transactionsApi.simulate(data);
      if (res.success && res.data) {
        showToast({
          type: res.data.riskLevel === 'CRITICAL' || res.data.riskLevel === 'HIGH' ? 'critical' : 'success',
          title: `TXN ${res.data.id} Evaluated (${res.data.riskScore}/100)`,
          message: `${res.data.riskLevel} risk detected: ${res.data.aiSummary || 'Heuristic rules executed'}`,
          linkUrl: `/transactions/${res.data.id}`
        });
      }
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Simulation Failed',
        message: err.message || 'Could not simulate transaction'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-cyan-500 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onOpenSimulation={() => setIsSimulationOpen(true)}
        onOpenKnowledgeHub={() => setIsKnowledgeOpen(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Persistent Desktop / Collapsible Tablet / Mobile Drawer Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Live Transaction Attack Simulator Modal */}
      <SimulationModal
        isOpen={isSimulationOpen}
        onClose={() => setIsSimulationOpen(false)}
        users={[]}
        onSimulate={handleSimulateTransaction}
        currency="INR"
      />

      {/* RAG Knowledge Base Modal */}
      <RAGKnowledgeModal
        isOpen={isKnowledgeOpen}
        onClose={() => setIsKnowledgeOpen(false)}
      />

      {/* Floating Dynamic Toaster */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            onClick={() => {
              if (toast.linkUrl) navigate(toast.linkUrl);
              removeToast(toast.id);
            }}
            className={`pointer-events-auto p-4 rounded-2xl shadow-2xl border backdrop-blur-xl transition-all duration-300 flex items-start space-x-3 cursor-pointer ${
              toast.type === 'critical'
                ? 'bg-slate-900/95 border-rose-500/80 text-white shadow-rose-500/20'
                : toast.type === 'warning'
                ? 'bg-slate-900/95 border-amber-500/80 text-white shadow-amber-500/20'
                : toast.type === 'error'
                ? 'bg-slate-900/95 border-red-500/80 text-white shadow-red-500/20'
                : 'bg-slate-900/95 border-cyan-500/80 text-white shadow-cyan-500/20'
            }`}
          >
            <div className={`p-2 rounded-xl shrink-0 ${
              toast.type === 'critical' || toast.type === 'error'
                ? 'bg-rose-500/20 text-rose-400'
                : toast.type === 'warning'
                ? 'bg-amber-500/20 text-amber-400'
                : 'bg-cyan-500/20 text-cyan-400'
            }`}>
              {toast.type === 'critical' ? <ShieldAlert className="w-5 h-5" /> :
               toast.type === 'warning' ? <AlertTriangle className="w-5 h-5" /> :
               toast.type === 'error' ? <X className="w-5 h-5" /> :
               <Zap className="w-5 h-5" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white truncate">{toast.title}</h4>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeToast(toast.id);
                  }}
                  className="text-slate-400 hover:text-white p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
                {toast.message}
              </p>
              {toast.linkUrl && (
                <span className="text-[10px] text-cyan-400 font-bold mt-1 inline-block">
                  Click to inspect forensics →
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
