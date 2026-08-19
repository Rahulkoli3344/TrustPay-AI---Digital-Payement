export type UserRole = 
  | 'CUSTOMER' 
  | 'FRAUD_ANALYST' 
  | 'ADMIN' 
  | 'customer' 
  | 'fraud_analyst' 
  | 'admin';

export type PaymentMethod = 
  | 'UPI' 
  | 'CREDIT_CARD' 
  | 'DEBIT_CARD' 
  | 'NET_BANKING' 
  | 'CRYPTO_P2P' 
  | 'INTERNATIONAL_WIRE';

export type TransactionStatus = 
  | 'APPROVED' 
  | 'PENDING'
  | 'UNDER_REVIEW' 
  | 'FLAGGED' 
  | 'BLOCKED' 
  | 'FAILED'
  | 'RESOLVED_LEGITIMATE' 
  | 'CONFIRMED_FRAUD';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type AlertSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type AlertStatus = 'OPEN' | 'NEW' | 'ACKNOWLEDGED' | 'IN_REVIEW' | 'ESCALATED' | 'RESOLVED' | 'DISMISSED';

export type CaseStatus = 'OPEN' | 'IN_REVIEW' | 'ESCALATED' | 'RESOLVED' | 'FALSE_POSITIVE';
export type CasePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type CaseStage = 'TRIAGE' | 'ANALYSIS' | 'EVIDENCE_COLLECTION' | 'CUSTOMER_OUTREACH' | 'SAR_FILING' | 'RESOLVED' | 'DISMISSED';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  balance?: number;
  accountAgeDays?: number;
  kycStatus?: 'VERIFIED' | 'PENDING' | 'TIER_3_ENHANCED';
  avgTxAmount?: number;
  status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE';
  createdAt: string;
  lastLogin?: string;
  homeLocation?: {
    city: string;
    country: string;
  };
  trustedDevices?: {
    deviceId: string;
    deviceName: string;
    lastUsed: string;
    isPrimary: boolean;
  }[];
}

export interface RiskFactor {
  id: string;
  name: string;
  category: 'VELOCITY' | 'AMOUNT' | 'DEVICE' | 'LOCATION' | 'BEHAVIOR' | 'AUTH';
  description: string;
  scoreContribution: number; // e.g. +25
  severity: 'low' | 'medium' | 'high' | 'critical';
  detectedValue: string;
  baselineValue: string;
}

export interface DeviceInfo {
  deviceId: string;
  deviceName: string;
  ipAddress: string;
  userAgent: string;
  isNewDevice: boolean;
  os: string;
  browser: string;
  fingerprintHash: string;
  isVpnOrProxy?: boolean;
}

export interface LocationInfo {
  city: string;
  country: string;
  lat: number;
  lng: number;
  isNewLocation: boolean;
  ipCity: string;
  ipCountry: string;
  distanceKmFromLastTx?: number;
  speedKmPerHour?: number;
}

export interface VelocityMetrics {
  txCountLast10Min: number;
  totalAmountLast1Hour: number;
  failedAuthAttemptsBeforeTx: number;
  sameMerchantTxLast24h: number;
}

export interface InvestigationNote {
  id: string;
  analystId: string;
  analystName: string;
  timestamp: string;
  message: string;
  actionTaken?: string;
}

export interface Transaction {
  id: string; // e.g. TXN-10245
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  merchantName: string;
  merchantCategory: string;
  timestamp: string;
  status: TransactionStatus;
  riskScore: number; // 0 - 100
  riskLevel: RiskLevel;
  riskFactors: RiskFactor[];
  anomalyDeviationPercent: number; // e.g. +340%
  customerAvgAmount: number;
  device: DeviceInfo;
  location: LocationInfo;
  velocityMetrics: VelocityMetrics;
  aiSummary?: string;
  investigationNotes: InvestigationNote[];
  resolutionRemarks?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  otpVerified?: boolean;
  isStepUpRequired?: boolean;
}

export interface FraudAlert {
  id: string;
  transactionId: string;
  transactionAmount: number;
  customerName: string;
  alertType: string;
  riskScore: number;
  severity: AlertSeverity;
  status: AlertStatus;
  createdAt: string;
  assignedAnalyst?: {
    id: string;
    name: string;
    email: string;
  };
  description: string;
  riskFactors: string[];
}

export interface InvestigationCase {
  id: string;
  transactionId: string;
  transaction?: Transaction;
  title: string;
  description?: string;
  stage?: CaseStage;
  priority: CasePriority | RiskLevel;
  status: CaseStatus;
  assignedAnalyst?: {
    id: string;
    name: string;
    email: string;
  };
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  aiSummary?: string;
  evidence?: {
    id: string;
    title: string;
    type: 'DEVICE_FINGERPRINT' | 'IP_GEOLOCATION' | 'VELOCITY_GRAPH' | 'AUTH_LOG' | 'AI_REASONING';
    details: string;
    timestamp: string;
  }[];
  timeline?: {
    id: string;
    title: string;
    description: string;
    timestamp: string;
    type: 'SYSTEM' | 'AI' | 'ANALYST' | 'USER';
  }[];
  notes?: InvestigationNote[];
  finalDecision?: {
    decision: 'CONFIRMED_FRAUD' | 'RESOLVED_LEGITIMATE' | 'ESCALATED' | 'CLOSED';
    decidedBy: string;
    decidedAt: string;
    remarks: string;
  };
}

export interface FraudRule {
  id: string;
  name: string;
  description: string;
  category: 'AMOUNT_THRESHOLD' | 'VELOCITY' | 'DEVICE_INTELLIGENCE' | 'GEO_ANOMALY' | 'AUTH_FAILURE' | 'MERCHANT_RISK';
  conditionType: string;
  thresholdValue: string | number;
  action: 'FLAG_FOR_REVIEW' | 'AUTO_BLOCK' | 'REQUIRE_STEP_UP_2FA' | 'INCREASE_SCORE';
  riskScoreModifier: number;
  isEnabled: boolean;
  priority: number;
  triggeredCount: number;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: {
    id?: string;
    name: string;
    role: UserRole;
    email: string;
  };
  action: string;
  resource?: string;
  entityType: 'TRANSACTION' | 'FRAUD_RULE' | 'USER' | 'INVESTIGATION' | 'ALERT' | 'SYSTEM';
  entityId: string;
  details: string;
  ipAddress: string;
  result?: 'SUCCESS' | 'FAILED' | 'WARNING';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'CRITICAL_ALERT' | 'INVESTIGATION_ASSIGNED' | 'TRANSACTION_BLOCKED' | 'SUSPICIOUS_ACTIVITY' | 'SYSTEM';
  timestamp: string;
  isRead: boolean;
  linkUrl?: string;
  metadata?: any;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'POLICIES' | 'INVESTIGATION_SOP' | 'REGULATORY_COMPLIANCE' | 'DEVICE_INTELLIGENCE' | 'SAR_FILING';
  tags: string[];
  summary: string;
  content: string;
  complianceRef: string;
  lastUpdated: string;
}

export interface SystemStats {
  totalVolume: number;
  totalTransactions: number;
  transactionsToday: number;
  suspiciousTransactions: number;
  confirmedFraud: number;
  totalFraudPrevented: number;
  avgRiskScore: number;
  falsePositiveRate: number;
  detectionAccuracy: number;
  blockedAttemptsToday: number;
  activeAlertsCount?: number;
  openInvestigationsCount?: number;
}

export interface AnalyticsData {
  fraudTrend: {
    date: string;
    totalTransactions: number;
    suspiciousCount: number;
    fraudCount: number;
    amountPrevented: number;
  }[];
  riskDistribution: {
    name: RiskLevel;
    count: number;
    percentage: number;
    color: string;
  }[];
  byPaymentMethod: {
    method: PaymentMethod;
    volume: number;
    fraudRate: number;
    count: number;
  }[];
  byLocation: {
    city: string;
    country: string;
    count: number;
    riskScore: number;
    fraudCount: number;
  }[];
  byDevice: {
    os: string;
    browser: string;
    count: number;
    riskScore: number;
  }[];
  byHour: {
    hour: string;
    transactions: number;
    fraudSpikes: number;
  }[];
  byCustomerSegment: {
    segment: string;
    totalUsers: number;
    fraudRisk: number;
  }[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  timestamp?: string;
}
