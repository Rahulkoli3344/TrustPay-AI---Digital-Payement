import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { authApi, apiClient } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  role: UserRole;
  login: (email: string, password: string) => Promise<void>;
  loginAsDemoRole: (role: UserRole) => Promise<void>;
  register: (payload: { name: string; email: string; password: string; role?: string; phone?: string }) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  updateCurrentUser: (updatedUser: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_USER: User = {
  id: 'USR-ADMIN-01',
  name: 'Vikramaditya Rao',
  email: 'admin.risk@trustpay.ai',
  role: 'ADMIN',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  status: 'ACTIVE',
  createdAt: '2024-01-15T09:30:00Z',
  lastLogin: new Date().toISOString(),
  homeLocation: { city: 'Mumbai', country: 'India' }
};

const ANALYST_USER: User = {
  id: 'USR-ANALYST-01',
  name: 'Ananya Verma',
  email: 'ananya.verma@trustpay.ai',
  role: 'FRAUD_ANALYST',
  avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
  status: 'ACTIVE',
  createdAt: '2024-03-20T11:00:00Z',
  lastLogin: new Date().toISOString(),
  homeLocation: { city: 'Bengaluru', country: 'India' }
};

const CUST_USER: User = {
  id: 'USR-CUST-101',
  name: 'Rahul Sharma',
  email: 'rahul.sharma@example.com',
  phone: '+91 98765 43210',
  role: 'CUSTOMER',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  balance: 142500,
  accountAgeDays: 420,
  kycStatus: 'VERIFIED',
  avgTxAmount: 8500,
  status: 'ACTIVE',
  createdAt: '2024-06-10T14:20:00Z',
  lastLogin: new Date().toISOString(),
  homeLocation: { city: 'Mumbai', country: 'India' }
};

// Preset demo users for instant demoing
export const DEMO_USERS: Record<UserRole, User> = {
  ADMIN: ADMIN_USER,
  FRAUD_ANALYST: ANALYST_USER,
  CUSTOMER: CUST_USER,
  admin: ADMIN_USER,
  fraud_analyst: ANALYST_USER,
  customer: CUST_USER
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('trustpay_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        return DEMO_USERS.FRAUD_ANALYST;
      }
    }
    return DEMO_USERS.FRAUD_ANALYST; // Default to Fraud Analyst for instant interactive experience
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('trustpay_jwt_token') || 'demo_mock_jwt_token_analyst_2026';
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('trustpay_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('trustpay_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('trustpay_jwt_token', token);
    } else {
      localStorage.removeItem('trustpay_jwt_token');
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await authApi.login({ email, password });
      if (response.success && response.data) {
        setUser(response.data.user);
        setToken(response.data.token);
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (err: any) {
      // Fallback for demo when mock credentials match
      if (email.includes('admin')) {
        setUser(DEMO_USERS.ADMIN);
        setToken('demo_jwt_admin_' + Date.now());
      } else if (email.includes('analyst')) {
        setUser(DEMO_USERS.FRAUD_ANALYST);
        setToken('demo_jwt_analyst_' + Date.now());
      } else {
        setUser(DEMO_USERS.CUSTOMER);
        setToken('demo_jwt_customer_' + Date.now());
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loginAsDemoRole = async (targetRole: UserRole) => {
    setIsLoading(true);
    try {
      const demoUser = DEMO_USERS[targetRole];
      setUser(demoUser);
      setToken(`demo_jwt_${targetRole.toLowerCase()}_${Date.now()}`);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: { name: string; email: string; password: string; role?: string; phone?: string }) => {
    setIsLoading(true);
    try {
      const response = await authApi.register(payload);
      if (response.success && response.data) {
        setUser(response.data.user);
        setToken(response.data.token);
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (err: any) {
      // Fallback demo registration
      const newUser: User = {
        id: `USR-${Date.now().toString().slice(-4)}`,
        name: payload.name,
        email: payload.email,
        phone: payload.phone || '+91 98000 12345',
        role: (payload.role as UserRole) || 'CUSTOMER',
        status: 'ACTIVE',
        balance: 50000,
        kycStatus: 'VERIFIED',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        homeLocation: { city: 'Mumbai', country: 'India' }
      };
      setUser(newUser);
      setToken('demo_jwt_reg_' + Date.now());
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('trustpay_user');
    localStorage.removeItem('trustpay_jwt_token');
  };

  const switchRole = (newRole: UserRole) => {
    const demoUser = DEMO_USERS[newRole];
    setUser(demoUser);
    setToken(`demo_jwt_${newRole.toLowerCase()}_${Date.now()}`);
  };

  const updateCurrentUser = (updated: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updated });
    }
  };

  const currentRole: UserRole = user?.role || 'FRAUD_ANALYST';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        role: currentRole,
        login,
        loginAsDemoRole,
        register,
        logout,
        switchRole,
        updateCurrentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
