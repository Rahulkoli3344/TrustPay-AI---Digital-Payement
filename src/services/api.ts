import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { 
  ApiResponse, 
  AuditLog, 
  FraudAlert, 
  FraudRule, 
  InvestigationCase, 
  KnowledgeArticle, 
  NotificationItem, 
  SystemStats, 
  Transaction, 
  User, 
  AnalyticsData 
} from '../types';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '/api/v1';

// Create Axios Instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 30000
});

// Request interceptor to attach JWT bearer token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('trustpay_jwt_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for consistent response unwrapping and error logging
apiClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse | any>) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Optional: Auto redirect to login if token is expired
      // localStorage.removeItem('trustpay_jwt_token');
    }
    return Promise.reject(error);
  }
);

// ==========================================
// API Services
// ==========================================

export const authApi = {
  login: async (credentials: { email: string; password: string }): Promise<ApiResponse<{ token: string; user: User }>> => {
    const res = await apiClient.post('/auth/login', credentials);
    return res.data;
  },
  register: async (payload: { name: string; email: string; password: string; role?: string; phone?: string }): Promise<ApiResponse<{ token: string; user: User }>> => {
    const res = await apiClient.post('/auth/register', payload);
    return res.data;
  },
  getMe: async (): Promise<ApiResponse<User>> => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },
  logout: async (): Promise<ApiResponse<null>> => {
    const res = await apiClient.post('/auth/logout');
    return res.data;
  }
};

export const transactionsApi = {
  getAll: async (params?: { 
    status?: string; 
    riskLevel?: string; 
    customerId?: string; 
    search?: string; 
    minAmount?: number; 
    maxAmount?: number;
    paymentMethod?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<Transaction[]>> => {
    const res = await apiClient.get('/transactions', { params });
    return res.data;
  },
  getById: async (id: string): Promise<ApiResponse<Transaction>> => {
    const res = await apiClient.get(`/transactions/${id}`);
    return res.data;
  },
  create: async (payload: Partial<Transaction>): Promise<ApiResponse<Transaction>> => {
    const res = await apiClient.post('/transactions', payload);
    return res.data;
  },
  simulate: async (payload: any): Promise<ApiResponse<Transaction>> => {
    const res = await apiClient.post('/transactions/simulate', payload);
    return res.data;
  },
  updateStatus: async (id: string, data: { status: string; remarks?: string; actorName?: string; actorRole?: string }): Promise<ApiResponse<Transaction>> => {
    const res = await apiClient.put(`/transactions/${id}/status`, data);
    return res.data;
  },
  addNote: async (id: string, message: string, analystName?: string): Promise<ApiResponse<any>> => {
    const res = await apiClient.post(`/transactions/${id}/notes`, { message, analystName });
    return res.data;
  },
  delete: async (id: string): Promise<ApiResponse<null>> => {
    const res = await apiClient.delete(`/transactions/${id}`);
    return res.data;
  }
};

export const fraudApi = {
  analyze: async (transactionId: string): Promise<ApiResponse<{ riskScore: number; riskLevel: string; factors: any[] }>> => {
    const res = await apiClient.post(`/fraud/analyze/${transactionId}`);
    return res.data;
  },
  getAlerts: async (params?: { severity?: string; status?: string }): Promise<ApiResponse<FraudAlert[]>> => {
    const res = await apiClient.get('/fraud/alerts', { params });
    return res.data;
  },
  getAlertById: async (id: string): Promise<ApiResponse<FraudAlert>> => {
    const res = await apiClient.get(`/fraud/alerts/${id}`);
    return res.data;
  },
  updateAlert: async (id: string, data: Partial<FraudAlert>): Promise<ApiResponse<FraudAlert>> => {
    const res = await apiClient.put(`/fraud/alerts/${id}`, data);
    return res.data;
  },
  getRiskAssessment: async (transactionId: string): Promise<ApiResponse<any>> => {
    const res = await apiClient.get(`/fraud/risk/${transactionId}`);
    return res.data;
  },
  getRules: async (): Promise<ApiResponse<FraudRule[]>> => {
    const res = await apiClient.get('/fraud/rules');
    return res.data;
  },
  createRule: async (rule: Partial<FraudRule>): Promise<ApiResponse<FraudRule>> => {
    const res = await apiClient.post('/fraud/rules', rule);
    return res.data;
  },
  updateRule: async (id: string, rule: Partial<FraudRule>): Promise<ApiResponse<FraudRule>> => {
    const res = await apiClient.put(`/fraud/rules/${id}`, rule);
    return res.data;
  },
  deleteRule: async (id: string): Promise<ApiResponse<null>> => {
    const res = await apiClient.delete(`/fraud/rules/${id}`);
    return res.data;
  }
};

export const investigationsApi = {
  getAll: async (params?: { status?: string; priority?: string; stage?: string }): Promise<ApiResponse<InvestigationCase[]>> => {
    const res = await apiClient.get('/investigations', { params });
    return res.data;
  },
  getById: async (id: string): Promise<ApiResponse<InvestigationCase>> => {
    const res = await apiClient.get(`/investigations/${id}`);
    return res.data;
  },
  create: async (payload: Partial<InvestigationCase> & { description?: string; assignedTo?: string }): Promise<ApiResponse<InvestigationCase>> => {
    const res = await apiClient.post('/investigations', payload);
    return res.data;
  },
  update: async (id: string, payload: Partial<InvestigationCase>): Promise<ApiResponse<InvestigationCase>> => {
    const res = await apiClient.put(`/investigations/${id}`, payload);
    return res.data;
  },
  updateStage: async (id: string, stage: string): Promise<ApiResponse<InvestigationCase>> => {
    const res = await apiClient.put(`/investigations/${id}`, { stage, status: stage === 'RESOLVED' ? 'RESOLVED' : 'IN_REVIEW' });
    return res.data;
  },
  addNote: async (id: string, data: { message: string; analystName?: string }): Promise<ApiResponse<any>> => {
    const res = await apiClient.post(`/investigations/${id}/notes`, data);
    return res.data;
  },
  submitDecision: async (id: string, data: { decision: string; remarks: string; decidedBy?: string }): Promise<ApiResponse<InvestigationCase>> => {
    const res = await apiClient.post(`/investigations/${id}/decision`, data);
    return res.data;
  }
};

export const analyticsApi = {
  getDashboardStats: async (): Promise<ApiResponse<SystemStats>> => {
    const res = await apiClient.get('/analytics/dashboard');
    return res.data;
  },
  getFullAnalytics: async (timeRange: string = '30d'): Promise<ApiResponse<AnalyticsData>> => {
    const res = await apiClient.get('/analytics/full', { params: { timeRange } });
    return res.data;
  },
  getFraudTrend: async (timeRange: string = '30d'): Promise<ApiResponse<any>> => {
    const res = await apiClient.get('/analytics/fraud-trend', { params: { timeRange } });
    return res.data;
  },
  getRiskDistribution: async (): Promise<ApiResponse<any>> => {
    const res = await apiClient.get('/analytics/risk-distribution');
    return res.data;
  },
  getPaymentMethods: async (): Promise<ApiResponse<any>> => {
    const res = await apiClient.get('/analytics/payment-methods');
    return res.data;
  }
};

export const aiApi = {
  investigate: async (transactionId: string, question?: string): Promise<ApiResponse<any>> => {
    const res = await apiClient.post('/ai/investigate', { transactionId, question });
    return res.data;
  },
  chat: async (messages: { role: string; content: string }[], contextTxId?: string): Promise<ApiResponse<{ reply: string; suggestedQuestions?: string[]; citations?: any[] }>> => {
    const res = await apiClient.post('/ai/chat', { messages, contextTxId });
    return res.data;
  },
  ragQuery: async (query: string, category?: string): Promise<ApiResponse<{ answer: string; sources: any[]; confidence: number; suggestedFollowUps: string[] }>> => {
    const res = await apiClient.post('/ai/rag/query', { query, category });
    return res.data;
  },
  queryKnowledge: async (query: string, category?: string): Promise<ApiResponse<{ answer: string; sources: any[]; confidence: number; suggestedFollowUps: string[] }>> => {
    const res = await apiClient.post('/ai/rag/query', { query, category });
    return res.data;
  },
  summarize: async (transactionId: string): Promise<ApiResponse<{ summary: string }>> => {
    const res = await apiClient.post('/ai/summarize', { transactionId });
    return res.data;
  }
};

export const adminApi = {
  getUsers: async (params?: { role?: string; status?: string; search?: string }): Promise<ApiResponse<User[]>> => {
    const res = await apiClient.get('/admin/users', { params });
    return res.data;
  },
  createUser: async (userData: Partial<User> & { password?: string }): Promise<ApiResponse<User>> => {
    const res = await apiClient.post('/admin/users', userData);
    return res.data;
  },
  updateUser: async (id: string, userData: Partial<User>): Promise<ApiResponse<User>> => {
    const res = await apiClient.put(`/admin/users/${id}`, userData);
    return res.data;
  },
  deleteUser: async (id: string): Promise<ApiResponse<null>> => {
    const res = await apiClient.delete(`/admin/users/${id}`);
    return res.data;
  },
  getAuditLogs: async (params?: { entityType?: string; actorRole?: string; search?: string }): Promise<ApiResponse<AuditLog[]>> => {
    const res = await apiClient.get('/admin/audit-logs', { params });
    return res.data;
  },
  getSystemHealth: async (): Promise<ApiResponse<any>> => {
    const res = await apiClient.get('/admin/system-health');
    return res.data;
  }
};

// Aliases for clean cross-view imports
export const rulesApi = {
  getAll: fraudApi.getRules,
  getRules: fraudApi.getRules,
  create: fraudApi.createRule,
  createRule: fraudApi.createRule,
  update: fraudApi.updateRule,
  updateRule: fraudApi.updateRule,
  delete: fraudApi.deleteRule,
  deleteRule: fraudApi.deleteRule
};

export const usersApi = {
  ...adminApi,
  getAll: adminApi.getUsers,
  getUsers: adminApi.getUsers
};
export const alertsApi = {
  getAll: fraudApi.getAlerts,
  getById: fraudApi.getAlertById,
  update: fraudApi.updateAlert,
  updateStatus: async (id: string, status: string) => fraudApi.updateAlert(id, { status: status as any })
};

export const notificationsApi = {
  getAll: async (): Promise<ApiResponse<NotificationItem[]>> => {
    const res = await apiClient.get('/notifications');
    return res.data;
  },
  markAsRead: async (id: string): Promise<ApiResponse<NotificationItem>> => {
    const res = await apiClient.put(`/notifications/${id}/read`);
    return res.data;
  },
  clearAll: async (): Promise<ApiResponse<null>> => {
    const res = await apiClient.post('/notifications/clear-all');
    return res.data;
  }
};

export const knowledgeApi = {
  getAll: async (): Promise<ApiResponse<KnowledgeArticle[]>> => {
    const res = await apiClient.get('/knowledge-base');
    return res.data;
  }
};

export const demoApi = {
  resetAndSeed: async (): Promise<ApiResponse<any>> => {
    const res = await apiClient.post('/demo/seed');
    return res.data;
  }
};
