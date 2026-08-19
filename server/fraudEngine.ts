import { FraudRule, RiskFactor, RiskLevel, Transaction, UserProfile } from '../src/types';

export interface FraudEvaluationResult {
  riskScore: number;
  riskLevel: RiskLevel;
  riskFactors: RiskFactor[];
  anomalyDeviationPercent: number;
  recommendedAction: 'APPROVED' | 'UNDER_REVIEW' | 'FLAGGED' | 'BLOCKED';
  triggeredRuleIds: string[];
  summaryText: string;
}

export function evaluateTransactionRisk(
  txData: Partial<Transaction>,
  customer: UserProfile,
  activeRules: FraudRule[],
  recentCustomerTransactions: Transaction[]
): FraudEvaluationResult {
  const riskFactors: RiskFactor[] = [];
  const triggeredRuleIds: string[] = [];
  let score = 10; // Base baseline score for all digital transactions

  const amount = txData.amount || 0;
  const customerAvg = customer.avgTxAmount || 2500;
  
  // 1. Amount Anomaly Calculation
  const deviationPercent = customerAvg > 0 ? Math.round(((amount - customerAvg) / customerAvg) * 100) : 0;
  
  if (deviationPercent >= 1500) { // e.g. 15x normal
    const contribution = 35;
    score += contribution;
    riskFactors.push({
      id: 'RF_AMOUNT_EXTREME',
      name: 'Extreme Amount Anomaly',
      category: 'AMOUNT',
      description: `Transaction amount (₹${amount.toLocaleString()}) is ${Math.round(deviationPercent / 100)}x higher than customer 30-day baseline average (₹${customerAvg.toLocaleString()}).`,
      scoreContribution: contribution,
      severity: 'critical',
      detectedValue: `₹${amount.toLocaleString()}`,
      baselineValue: `₹${customerAvg.toLocaleString()}`
    });
  } else if (deviationPercent >= 400) { // e.g. 4x - 15x normal
    const contribution = 25;
    score += contribution;
    riskFactors.push({
      id: 'RF_AMOUNT_HIGH',
      name: 'Unusual Transaction Amount',
      category: 'AMOUNT',
      description: `Transaction amount (₹${amount.toLocaleString()}) exceeds customer typical baseline by +${deviationPercent}%.`,
      scoreContribution: contribution,
      severity: 'high',
      detectedValue: `₹${amount.toLocaleString()}`,
      baselineValue: `₹${customerAvg.toLocaleString()}`
    });
  } else if (deviationPercent >= 150) {
    const contribution = 12;
    score += contribution;
    riskFactors.push({
      id: 'RF_AMOUNT_MODERATE',
      name: 'Moderate Amount Spike',
      category: 'AMOUNT',
      description: `Transaction amount is +${deviationPercent}% above user profile average.`,
      scoreContribution: contribution,
      severity: 'medium',
      detectedValue: `₹${amount.toLocaleString()}`,
      baselineValue: `₹${customerAvg.toLocaleString()}`
    });
  }

  // 2. Device Intelligence Check
  const device = txData.device;
  if (device) {
    const isKnownDevice = customer.trustedDevices.some(d => d.deviceId === device.deviceId);
    if (device.isNewDevice || !isKnownDevice) {
      const contribution = 22;
      score += contribution;
      riskFactors.push({
        id: 'RF_DEVICE_NEW',
        name: 'Unrecognized Device Fingerprint',
        category: 'DEVICE',
        description: `Payment initiated from an unverified device (${device.deviceName} / ${device.os} - ${device.browser}). Not in customer trusted device registry.`,
        scoreContribution: contribution,
        severity: 'high',
        detectedValue: device.deviceName || 'New Unknown Device',
        baselineValue: customer.trustedDevices.map(d => d.deviceName).join(', ') || 'None'
      });
    }

    if (device.isVpnOrProxy) {
      const contribution = 18;
      score += contribution;
      riskFactors.push({
        id: 'RF_DEVICE_VPN',
        name: 'VPN / Anonymous Proxy Detected',
        category: 'DEVICE',
        description: `IP address (${device.ipAddress}) resolves to a commercial VPN, TOR exit node, or cloud datacenter ASN.`,
        scoreContribution: contribution,
        severity: 'high',
        detectedValue: 'Active Proxy/VPN',
        baselineValue: 'Residential ISP'
      });
    }
  }

  // 3. Location & Geolocation Velocity (Impossible Travel)
  const location = txData.location;
  if (location) {
    const isHomeLocation = location.city.toLowerCase() === customer.homeLocation.city.toLowerCase() &&
                           location.country.toLowerCase() === customer.homeLocation.country.toLowerCase();
    
    if (location.isNewLocation && !isHomeLocation) {
      const isForeignCountry = location.country.toLowerCase() !== customer.homeLocation.country.toLowerCase();
      const contribution = isForeignCountry ? 25 : 12;
      score += contribution;
      riskFactors.push({
        id: 'RF_LOCATION_NEW',
        name: isForeignCountry ? 'Cross-Border International Origin' : 'Unusual Geographic Origin',
        category: 'LOCATION',
        description: `Payment originated from ${location.city}, ${location.country}. Customer primary residence is ${customer.homeLocation.city}, ${customer.homeLocation.country}.`,
        scoreContribution: contribution,
        severity: isForeignCountry ? 'high' : 'medium',
        detectedValue: `${location.city}, ${location.country}`,
        baselineValue: `${customer.homeLocation.city}, ${customer.homeLocation.country}`
      });
    }

    if (location.speedKmPerHour && location.speedKmPerHour > 750) {
      const contribution = 30;
      score += contribution;
      riskFactors.push({
        id: 'RF_IMPOSSIBLE_TRAVEL',
        name: 'Impossible Travel Velocity Anomaly',
        category: 'LOCATION',
        description: `Consecutive transaction requires physically impossible speed of ${Math.round(location.speedKmPerHour)} km/h across ${Math.round(location.distanceKmFromLastTx || 0)} km. Strong signal of credential sharing or proxy evasion.`,
        scoreContribution: contribution,
        severity: 'critical',
        detectedValue: `${Math.round(location.speedKmPerHour)} km/h velocity`,
        baselineValue: '< 120 km/h ground speed'
      });
    }
  }

  // 4. Velocity Metrics (Burst transactions in last 10 mins)
  const velocity = txData.velocityMetrics;
  if (velocity) {
    if (velocity.txCountLast10Min >= 4) {
      const contribution = 28;
      score += contribution;
      riskFactors.push({
        id: 'RF_VELOCITY_BURST',
        name: 'High Frequency Velocity Burst',
        category: 'VELOCITY',
        description: `${velocity.txCountLast10Min} transactions attempted within a 10-minute window. Rapid fund extraction or automated script signature.`,
        scoreContribution: contribution,
        severity: 'critical',
        detectedValue: `${velocity.txCountLast10Min} txs in 10m`,
        baselineValue: '1 tx / 3 hours'
      });
    } else if (velocity.txCountLast10Min >= 2) {
      const contribution = 12;
      score += contribution;
      riskFactors.push({
        id: 'RF_VELOCITY_MODERATE',
        name: 'Elevated Transaction Velocity',
        category: 'VELOCITY',
        description: `${velocity.txCountLast10Min} transactions initiated in quick succession.`,
        scoreContribution: contribution,
        severity: 'medium',
        detectedValue: `${velocity.txCountLast10Min} txs in 10m`,
        baselineValue: 'Normal spacing'
      });
    }

    if (velocity.failedAuthAttemptsBeforeTx >= 3) {
      const contribution = 25;
      score += contribution;
      riskFactors.push({
        id: 'RF_AUTH_FAILED_BURST',
        name: 'Multiple Prior Failed Auth Attempts',
        category: 'AUTH',
        description: `${velocity.failedAuthAttemptsBeforeTx} failed PIN / OTP / 2FA verification attempts immediately preceding this transaction.`,
        scoreContribution: contribution,
        severity: 'high',
        detectedValue: `${velocity.failedAuthAttemptsBeforeTx} failed attempts`,
        baselineValue: '0 failed attempts'
      });
    }
  }

  // 5. Merchant Category & High Risk MCC
  const merchantCat = (txData.merchantCategory || '').toLowerCase();
  if (merchantCat.includes('crypto') || merchantCat.includes('p2p') || merchantCat.includes('gambling') || merchantCat.includes('luxury') || merchantCat.includes('wire')) {
    const contribution = 15;
    score += contribution;
    riskFactors.push({
      id: 'RF_MERCHANT_HIGH_RISK',
      name: 'High-Risk Merchant Category (MCC)',
      category: 'BEHAVIOR',
      description: `Merchant (${txData.merchantName} - ${txData.merchantCategory}) is categorized as high risk for money laundering and irreversible off-ramping.`,
      scoreContribution: contribution,
      severity: 'medium',
      detectedValue: txData.merchantCategory || 'High Risk MCC',
      baselineValue: 'Standard Retail'
    });
  }

  // 6. Time of Day Anomaly (Midnight 01:00 - 04:30 AM local time)
  const txHour = new Date(txData.timestamp || Date.now()).getHours();
  if (txHour >= 1 && txHour <= 4 && amount > 10000) {
    const contribution = 10;
    score += contribution;
    riskFactors.push({
      id: 'RF_ODD_HOURS',
      name: 'Unusual Midnight Activity Window',
      category: 'BEHAVIOR',
      description: `High-value transfer executed at ${txHour}:00 AM, outside customer normal operating circadian window (07:00 - 23:00).`,
      scoreContribution: contribution,
      severity: 'low',
      detectedValue: `${txHour}:00 hrs`,
      baselineValue: '08:00 - 22:00 hrs'
    });
  }

  // 7. Active Custom Fraud Rules Evaluation
  for (const rule of activeRules) {
    if (!rule.isEnabled) continue;

    let isTriggered = false;
    if (rule.category === 'AMOUNT_THRESHOLD' && amount >= Number(rule.thresholdValue)) {
      isTriggered = true;
    } else if (rule.category === 'VELOCITY' && velocity && velocity.txCountLast10Min >= Number(rule.thresholdValue)) {
      isTriggered = true;
    } else if (rule.category === 'DEVICE_INTELLIGENCE' && device && (device.isNewDevice || device.isVpnOrProxy)) {
      isTriggered = true;
    } else if (rule.category === 'GEO_ANOMALY' && location && location.isNewLocation) {
      isTriggered = true;
    } else if (rule.category === 'AUTH_FAILURE' && velocity && velocity.failedAuthAttemptsBeforeTx >= Number(rule.thresholdValue)) {
      isTriggered = true;
    }

    if (isTriggered) {
      triggeredRuleIds.push(rule.id);
      score += rule.riskScoreModifier;
      rule.triggeredCount += 1;
    }
  }

  // Clamp score strictly between 0 and 99 (or 100 for verified malicious)
  score = Math.min(100, Math.max(5, score));

  // Determine Risk Tier Level
  let riskLevel: RiskLevel = 'LOW';
  let recommendedAction: 'APPROVED' | 'UNDER_REVIEW' | 'FLAGGED' | 'BLOCKED' = 'APPROVED';

  if (score >= 85) {
    riskLevel = 'CRITICAL';
    recommendedAction = 'BLOCKED';
  } else if (score >= 65) {
    riskLevel = 'HIGH';
    recommendedAction = 'FLAGGED';
  } else if (score >= 35) {
    riskLevel = 'MEDIUM';
    recommendedAction = 'UNDER_REVIEW';
  } else {
    riskLevel = 'LOW';
    recommendedAction = 'APPROVED';
  }

  // Synthesize Summary Text
  let summaryText = '';
  if (riskFactors.length === 0) {
    summaryText = 'Normal transaction aligned with user historical spending habits and trusted device fingerprint.';
  } else {
    const factorNames = riskFactors.map(f => f.name).slice(0, 3).join(' + ');
    summaryText = `Risk Score ${score}/100 (${riskLevel}). Flagged due to: ${factorNames}${riskFactors.length > 3 ? ` and ${riskFactors.length - 3} other factors` : ''}.`;
  }

  return {
    riskScore: score,
    riskLevel,
    riskFactors,
    anomalyDeviationPercent: deviationPercent,
    recommendedAction,
    triggeredRuleIds,
    summaryText
  };
}
