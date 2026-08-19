import { 
  AuditLog, 
  FraudRule, 
  SystemStats, 
  Transaction, 
  UserProfile 
} from '../src/types';

export class DatabaseStore {
  public users: UserProfile[] = [];
  public transactions: Transaction[] = [];
  public fraudRules: FraudRule[] = [];
  public auditLogs: AuditLog[] = [];
  public stats: SystemStats = {
    totalVolume: 24800000,
    totalTransactions: 12482,
    transactionsToday: 842,
    suspiciousTransactions: 347,
    confirmedFraud: 82,
    totalFraudPrevented: 3200000,
    avgRiskScore: 24.5,
    falsePositiveRate: 2.1,
    detectionAccuracy: 97.8,
    blockedAttemptsToday: 29
  };

  constructor() {
    this.seedInitialData();
  }

  public seedInitialData() {
    this.users = [
      {
        id: 'USR-801',
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        phone: '+91 98765 43210',
        role: 'CUSTOMER',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        balance: 142500,
        accountAgeDays: 420,
        kycStatus: 'TIER_3_ENHANCED',
        avgTxAmount: 2400,
        status: 'ACTIVE',
        createdAt: '2024-01-10T08:00:00Z',
        trustedDevices: [
          { deviceId: 'DEV-1', deviceName: 'iPhone 15 Pro (Personal)', lastUsed: '2026-08-18T08:30:00Z', isPrimary: true },
          { deviceId: 'DEV-2', deviceName: 'MacBook Pro 16" (Work)', lastUsed: '2026-08-17T18:20:00Z', isPrimary: false }
        ],
        homeLocation: { city: 'Mumbai', country: 'India' }
      },
      {
        id: 'USR-802',
        name: 'Priya Patel',
        email: 'priya.patel@example.com',
        phone: '+91 98234 56789',
        role: 'CUSTOMER',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        balance: 89000,
        accountAgeDays: 180,
        kycStatus: 'VERIFIED',
        avgTxAmount: 3200,
        status: 'ACTIVE',
        createdAt: '2024-03-15T10:00:00Z',
        trustedDevices: [
          { deviceId: 'DEV-3', deviceName: 'Samsung Galaxy S24', lastUsed: '2026-08-18T09:10:00Z', isPrimary: true }
        ],
        homeLocation: { city: 'Bengaluru', country: 'India' }
      },
      {
        id: 'USR-803',
        name: 'Vikram Mehta',
        email: 'vikram.mehta@example.com',
        phone: '+91 91234 11223',
        role: 'CUSTOMER',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        balance: 310000,
        accountAgeDays: 950,
        kycStatus: 'TIER_3_ENHANCED',
        avgTxAmount: 8500,
        status: 'ACTIVE',
        createdAt: '2023-11-20T12:00:00Z',
        trustedDevices: [
          { deviceId: 'DEV-4', deviceName: 'Pixel 8 Pro', lastUsed: '2026-08-18T07:45:00Z', isPrimary: true }
        ],
        homeLocation: { city: 'New Delhi', country: 'India' }
      },
      {
        id: 'USR-ANALYST-1',
        name: 'Ananya Verma',
        email: 'ananya.fraudops@trustpay.ai',
        phone: '+91 99000 88776',
        role: 'FRAUD_ANALYST',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        balance: 0,
        accountAgeDays: 600,
        kycStatus: 'TIER_3_ENHANCED',
        avgTxAmount: 0,
        status: 'ACTIVE',
        createdAt: '2024-02-01T09:00:00Z',
        trustedDevices: [],
        homeLocation: { city: 'Mumbai', country: 'India' }
      },
      {
        id: 'USR-ADMIN-1',
        name: 'Chief Risk Officer (Admin)',
        email: 'admin.risk@trustpay.ai',
        phone: '+91 99999 00000',
        role: 'ADMIN',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
        balance: 0,
        accountAgeDays: 1200,
        kycStatus: 'TIER_3_ENHANCED',
        avgTxAmount: 0,
        status: 'ACTIVE',
        createdAt: '2023-08-01T09:00:00Z',
        trustedDevices: [],
        homeLocation: { city: 'Mumbai', country: 'India' }
      }
    ];

    this.fraudRules = [
      {
        id: 'RULE-101',
        name: 'High Value Anomaly Spike (>₹50,000)',
        description: 'Flags transactions exceeding ₹50,000 when initiated from unverified devices or foreign IPs.',
        category: 'AMOUNT_THRESHOLD',
        conditionType: 'GREATER_THAN',
        thresholdValue: 50000,
        action: 'FLAG_FOR_REVIEW',
        riskScoreModifier: 30,
        isEnabled: true,
        priority: 1,
        triggeredCount: 142,
        createdAt: '2026-01-01T00:00:00Z'
      },
      {
        id: 'RULE-102',
        name: 'Rapid Velocity Burst (>3 tx in 10 mins)',
        description: 'Auto-blocks transactions if customer executes 4 or more payments within 10 minutes.',
        category: 'VELOCITY',
        conditionType: 'BURST_COUNT',
        thresholdValue: 4,
        action: 'AUTO_BLOCK',
        riskScoreModifier: 35,
        isEnabled: true,
        priority: 2,
        triggeredCount: 89,
        createdAt: '2026-01-05T00:00:00Z'
      },
      {
        id: 'RULE-103',
        name: 'Impossible Geolocation Travel Velocity',
        description: 'Flags transactions requiring >750 km/h physical movement between consecutive transactions.',
        category: 'GEO_ANOMALY',
        conditionType: 'SPEED_KMH',
        thresholdValue: 750,
        action: 'FLAG_FOR_REVIEW',
        riskScoreModifier: 35,
        isEnabled: true,
        priority: 1,
        triggeredCount: 54,
        createdAt: '2026-01-10T00:00:00Z'
      },
      {
        id: 'RULE-104',
        name: 'Anonymous Proxy / Tor / VPN Exit Node',
        description: 'Applies risk penalty when client IP is verified as anonymous proxy or datacenter ASN.',
        category: 'DEVICE_INTELLIGENCE',
        conditionType: 'IS_VPN',
        thresholdValue: 'true',
        action: 'REQUIRE_STEP_UP_2FA',
        riskScoreModifier: 20,
        isEnabled: true,
        priority: 3,
        triggeredCount: 215,
        createdAt: '2026-01-12T00:00:00Z'
      },
      {
        id: 'RULE-105',
        name: 'Multiple Prior 2FA/OTP Failures (>=3)',
        description: 'Escalates risk when 3 or more incorrect OTP/PIN attempts precede payment authorization.',
        category: 'AUTH_FAILURE',
        conditionType: 'FAILED_ATTEMPTS',
        thresholdValue: 3,
        action: 'AUTO_BLOCK',
        riskScoreModifier: 28,
        isEnabled: true,
        priority: 2,
        triggeredCount: 67,
        createdAt: '2026-01-15T00:00:00Z'
      }
    ];

    this.transactions = [
      {
        id: 'TXN10245',
        customerId: 'USR-801',
        customerName: 'Rahul Sharma',
        customerEmail: 'rahul.sharma@example.com',
        customerPhone: '+91 98765 43210',
        amount: 85000,
        currency: 'INR',
        paymentMethod: 'UPI',
        merchantName: 'CoinXchange P2P Express',
        merchantCategory: 'Crypto / Digital Assets (MCC 6051)',
        timestamp: '2026-08-18T09:22:15Z',
        status: 'FLAGGED',
        riskScore: 91,
        riskLevel: 'CRITICAL',
        anomalyDeviationPercent: 3441,
        customerAvgAmount: 2400,
        device: {
          deviceId: 'DEV-UNKNOWN-99',
          deviceName: 'Linux Chrome Headless (Generic PC)',
          ipAddress: '185.220.101.42',
          userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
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
        },
        riskFactors: [
          {
            id: 'RF_1',
            name: 'Extreme Amount Anomaly',
            category: 'AMOUNT',
            description: 'Amount (₹85,000) is 35x customer baseline average (₹2,400).',
            scoreContribution: 35,
            severity: 'critical',
            detectedValue: '₹85,000',
            baselineValue: '₹2,400'
          },
          {
            id: 'RF_2',
            name: 'Unrecognized Device Fingerprint',
            category: 'DEVICE',
            description: 'Unverified Linux headless user-agent; not in customer trusted device registry.',
            scoreContribution: 22,
            severity: 'high',
            detectedValue: 'Linux Chrome Headless',
            baselineValue: 'iPhone 15 Pro'
          },
          {
            id: 'RF_3',
            name: 'Impossible Travel Velocity Anomaly',
            category: 'LOCATION',
            description: 'Transaction in Bucharest, Romania 30 mins after Mumbai authorization (Velocity >12,000 km/h).',
            scoreContribution: 30,
            severity: 'critical',
            detectedValue: '12,200 km/h',
            baselineValue: '< 120 km/h'
          },
          {
            id: 'RF_4',
            name: 'High Frequency Velocity Burst',
            category: 'VELOCITY',
            description: '4 transactions attempted within a 10-minute window.',
            scoreContribution: 28,
            severity: 'critical',
            detectedValue: '4 tx / 10m',
            baselineValue: '1 tx / 3h'
          }
        ],
        aiSummary: 'Transaction: ₹85,000 | Risk: CRITICAL (91/100). Flagged due to: New device + unusual location (Romania) + unusually high amount (+3441%) + multiple transactions within 10 minutes.',
        investigationNotes: [
          {
            id: 'NOTE-1',
            analystId: 'USR-ANALYST-1',
            analystName: 'Ananya Verma',
            timestamp: '2026-08-18T09:25:00Z',
            message: 'Initiated outbound verification check. High probability of Account Takeover (ATO) via compromised session token. Payment held pending step-up biometric challenge.'
          }
        ]
      },
      {
        id: 'TXN10241',
        customerId: 'USR-802',
        customerName: 'Priya Patel',
        customerEmail: 'priya.patel@example.com',
        customerPhone: '+91 98234 56789',
        amount: 42500,
        currency: 'INR',
        paymentMethod: 'CREDIT_CARD',
        merchantName: 'Apex Electronics Online',
        merchantCategory: 'Consumer Electronics & Hardware',
        timestamp: '2026-08-18T09:05:40Z',
        status: 'UNDER_REVIEW',
        riskScore: 67,
        riskLevel: 'HIGH',
        anomalyDeviationPercent: 1228,
        customerAvgAmount: 3200,
        device: {
          deviceId: 'DEV-NEW-55',
          deviceName: 'Windows 11 PC (Firefox)',
          ipAddress: '103.212.14.88',
          userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:130.0) Gecko/20100101 Firefox/130.0',
          isNewDevice: true,
          os: 'Windows 11',
          browser: 'Firefox 130',
          fingerprintHash: 'fp_win_44a1'
        },
        location: {
          city: 'Hyderabad',
          country: 'India',
          lat: 17.3850,
          lng: 78.4867,
          isNewLocation: true,
          ipCity: 'Hyderabad',
          ipCountry: 'India',
          distanceKmFromLastTx: 570,
          speedKmPerHour: 285
        },
        velocityMetrics: {
          txCountLast10Min: 2,
          totalAmountLast1Hour: 42500,
          failedAuthAttemptsBeforeTx: 1,
          sameMerchantTxLast24h: 1
        },
        riskFactors: [
          {
            id: 'RF_10',
            name: 'Unusual Transaction Amount',
            category: 'AMOUNT',
            description: 'Amount (₹42,500) is +1228% higher than average ₹3,200.',
            scoreContribution: 25,
            severity: 'high',
            detectedValue: '₹42,500',
            baselineValue: '₹3,200'
          },
          {
            id: 'RF_11',
            name: 'Unrecognized Device Fingerprint',
            category: 'DEVICE',
            description: 'First transaction initiated from Windows 11 Firefox.',
            scoreContribution: 22,
            severity: 'high',
            detectedValue: 'Windows 11 Firefox',
            baselineValue: 'Samsung Galaxy S24'
          },
          {
            id: 'RF_12',
            name: 'Unusual Geographic Origin',
            category: 'LOCATION',
            description: 'Payment from Hyderabad; primary residence is Bengaluru.',
            scoreContribution: 12,
            severity: 'medium',
            detectedValue: 'Hyderabad',
            baselineValue: 'Bengaluru'
          }
        ],
        aiSummary: 'Transaction: ₹42,500 | Risk: HIGH (67/100). Flagged due to new device fingerprint + high-value consumer electronics purchase in a non-home city.',
        investigationNotes: []
      },
      {
        id: 'TXN10238',
        customerId: 'USR-803',
        customerName: 'Vikram Mehta',
        customerEmail: 'vikram.mehta@example.com',
        customerPhone: '+91 91234 11223',
        amount: 4500,
        currency: 'INR',
        paymentMethod: 'UPI',
        merchantName: 'Blue Tokai Coffee Roasters',
        merchantCategory: 'Food & Beverage',
        timestamp: '2026-08-18T08:42:10Z',
        status: 'APPROVED',
        riskScore: 12,
        riskLevel: 'LOW',
        anomalyDeviationPercent: -47,
        customerAvgAmount: 8500,
        device: {
          deviceId: 'DEV-4',
          deviceName: 'Pixel 8 Pro',
          ipAddress: '152.58.19.12',
          userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36',
          isNewDevice: false,
          os: 'Android 14',
          browser: 'Chrome Mobile',
          fingerprintHash: 'fp_pix_8'
        },
        location: {
          city: 'New Delhi',
          country: 'India',
          lat: 28.6139,
          lng: 77.2090,
          isNewLocation: false,
          ipCity: 'New Delhi',
          ipCountry: 'India'
        },
        velocityMetrics: {
          txCountLast10Min: 1,
          totalAmountLast1Hour: 4500,
          failedAuthAttemptsBeforeTx: 0,
          sameMerchantTxLast24h: 1
        },
        riskFactors: [],
        aiSummary: 'Normal transaction aligned with user historical spending habits and trusted device fingerprint.',
        investigationNotes: []
      },
      {
        id: 'TXN10234',
        customerId: 'USR-801',
        customerName: 'Rahul Sharma',
        customerEmail: 'rahul.sharma@example.com',
        customerPhone: '+91 98765 43210',
        amount: 195000,
        currency: 'INR',
        paymentMethod: 'INTERNATIONAL_WIRE',
        merchantName: 'Global Vault Offshore Holding',
        merchantCategory: 'Money Transfer / Forex (MCC 6051)',
        timestamp: '2026-08-17T23:14:02Z',
        status: 'CONFIRMED_FRAUD',
        riskScore: 98,
        riskLevel: 'CRITICAL',
        anomalyDeviationPercent: 8025,
        customerAvgAmount: 2400,
        device: {
          deviceId: 'DEV-SPOOF-01',
          deviceName: 'Emulated Android 11 (Tor Network)',
          ipAddress: '198.98.56.12',
          userAgent: 'Mozilla/5.0 (Linux; U; Android 11; generic)',
          isNewDevice: true,
          os: 'Android (Emulated)',
          browser: 'Tor Browser',
          fingerprintHash: 'fp_tor_882',
          isVpnOrProxy: true
        },
        location: {
          city: 'Amsterdam',
          country: 'Netherlands',
          lat: 52.3676,
          lng: 4.9041,
          isNewLocation: true,
          ipCity: 'Amsterdam',
          ipCountry: 'Netherlands',
          distanceKmFromLastTx: 6850,
          speedKmPerHour: 14500
        },
        velocityMetrics: {
          txCountLast10Min: 5,
          totalAmountLast1Hour: 240000,
          failedAuthAttemptsBeforeTx: 4,
          sameMerchantTxLast24h: 2
        },
        riskFactors: [
          {
            id: 'RF_20',
            name: 'Extreme Amount Anomaly',
            category: 'AMOUNT',
            description: 'Amount (₹1,95,000) is 81x customer baseline.',
            scoreContribution: 35,
            severity: 'critical',
            detectedValue: '₹1,95,000',
            baselineValue: '₹2,400'
          },
          {
            id: 'RF_21',
            name: 'VPN / Anonymous Proxy Detected',
            category: 'DEVICE',
            description: 'Tor Exit Node fingerprint detected.',
            scoreContribution: 20,
            severity: 'critical',
            detectedValue: 'Tor Proxy',
            baselineValue: 'Jio 5G Residential'
          },
          {
            id: 'RF_22',
            name: 'Impossible Travel Velocity Anomaly',
            category: 'LOCATION',
            description: 'Amsterdam origin within 15 minutes of Mumbai activity.',
            scoreContribution: 30,
            severity: 'critical',
            detectedValue: '14,500 km/h',
            baselineValue: '< 120 km/h'
          },
          {
            id: 'RF_23',
            name: 'Multiple Prior Failed Auth Attempts',
            category: 'AUTH',
            description: '4 failed PIN attempts before auth.',
            scoreContribution: 25,
            severity: 'high',
            detectedValue: '4 failures',
            baselineValue: '0'
          }
        ],
        aiSummary: 'Transaction: ₹1,95,000 | Risk: CRITICAL (98/100). Confirmed Money Mule wire attempt originating from Tor node with multiple auth failures.',
        investigationNotes: [
          {
            id: 'NOTE-2',
            analystId: 'USR-ANALYST-1',
            analystName: 'Ananya Verma',
            timestamp: '2026-08-17T23:30:00Z',
            message: 'Customer contacted via secondary phone channel. Confirmed credential phishing attack earlier that evening. Funds intercepted and card/UPI handle frozen.'
          }
        ],
        resolvedBy: 'Ananya Verma',
        resolvedAt: '2026-08-17T23:32:00Z',
        resolutionRemarks: 'Confirmed unauthorized Account Takeover. Reversed outbound wire and reported to FIU-IND under SAR guidelines.'
      },
      {
        id: 'TXN10229',
        customerId: 'USR-802',
        customerName: 'Priya Patel',
        customerEmail: 'priya.patel@example.com',
        customerPhone: '+91 98234 56789',
        amount: 2800,
        currency: 'INR',
        paymentMethod: 'UPI',
        merchantName: 'Swiggy Instamart',
        merchantCategory: 'Groceries & Daily Needs',
        timestamp: '2026-08-17T20:15:30Z',
        status: 'RESOLVED_LEGITIMATE',
        riskScore: 38,
        riskLevel: 'MEDIUM',
        anomalyDeviationPercent: -12,
        customerAvgAmount: 3200,
        device: {
          deviceId: 'DEV-3',
          deviceName: 'Samsung Galaxy S24',
          ipAddress: '49.37.102.19',
          userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-S921B)',
          isNewDevice: false,
          os: 'Android 14',
          browser: 'Samsung Internet',
          fingerprintHash: 'fp_sam_s24'
        },
        location: {
          city: 'Bengaluru',
          country: 'India',
          lat: 12.9716,
          lng: 77.5946,
          isNewLocation: false,
          ipCity: 'Bengaluru',
          ipCountry: 'India'
        },
        velocityMetrics: {
          txCountLast10Min: 1,
          totalAmountLast1Hour: 2800,
          failedAuthAttemptsBeforeTx: 0,
          sameMerchantTxLast24h: 2
        },
        riskFactors: [
          {
            id: 'RF_31',
            name: 'Late Evening Order Surge',
            category: 'BEHAVIOR',
            description: 'Minor time cluster variance.',
            scoreContribution: 8,
            severity: 'low',
            detectedValue: '20:15 hrs',
            baselineValue: '12:00 - 18:00 hrs'
          }
        ],
        aiSummary: 'Transaction: ₹2,800 | Risk: MEDIUM (38/100). Verified as legitimate grocery delivery order.',
        investigationNotes: [],
        resolvedBy: 'Ananya Verma',
        resolvedAt: '2026-08-17T20:30:00Z',
        resolutionRemarks: 'Verified legitimate recurring grocery merchant.'
      }
    ];

    this.auditLogs = [
      {
        id: 'LOG-501',
        timestamp: '2026-08-18T09:25:00Z',
        actor: { name: 'Ananya Verma', role: 'fraud_analyst', email: 'ananya.fraudops@trustpay.ai' },
        action: 'INVESTIGATION_OPENED',
        entityType: 'TRANSACTION',
        entityId: 'TXN10245',
        details: 'Analyst flagged transaction for ATO review; requested biometric step-up 2FA.',
        ipAddress: '10.0.4.12'
      },
      {
        id: 'LOG-502',
        timestamp: '2026-08-18T09:00:00Z',
        actor: { name: 'Chief Risk Officer (Admin)', role: 'admin', email: 'admin.risk@trustpay.ai' },
        action: 'RULE_UPDATED',
        entityType: 'FRAUD_RULE',
        entityId: 'RULE-101',
        details: 'Lowered high-value threshold to ₹50,000 to catch anomalous crypto transfers.',
        ipAddress: '10.0.1.5'
      },
      {
        id: 'LOG-503',
        timestamp: '2026-08-17T23:32:00Z',
        actor: { name: 'Ananya Verma', role: 'fraud_analyst', email: 'ananya.fraudops@trustpay.ai' },
        action: 'TRANSACTION_CONFIRMED_FRAUD',
        entityType: 'TRANSACTION',
        entityId: 'TXN10234',
        details: 'Marked ₹195,000 wire as confirmed fraud; initiated token revocation and account freeze.',
        ipAddress: '10.0.4.12'
      }
    ];
  }
}

export const db = new DatabaseStore();
