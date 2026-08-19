import { KnowledgeArticle } from '../src/types';

export const FRAUD_KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'DOC-101',
    title: 'High-Value Transaction from Unrecognized Device SOP',
    category: 'INVESTIGATION_SOP',
    tags: ['new_device', 'high_value', 'ato', 'step_up_2fa', 'freeze_guideline'],
    summary: 'Step-by-step standard operating procedure when a transaction exceeds 3x user baseline and originates from an unverified device fingerprint.',
    complianceRef: 'SOP-SEC-2026-v3.2',
    lastUpdated: '2026-02-10',
    content: `### 1. Initial Triage & Velocity Verification
- **Criteria**: Transaction amount > ₹25,000 (or >300% of user's 30-day moving average) AND device fingerprint hash does not exist in customer's \`trustedDevices\` registry.
- **Immediate Step**: Check transaction velocity in the last 10 minutes. If \`txCountLast10Min >= 3\` or if multiple micro-transactions (card testing) preceded this payment, place an immediate temporary hold (\`UNDER_REVIEW\`).

### 2. Device & IP Geolocation Telemetry
- Check IP address against known VPN/TOR exit node lists, datacenter ASNs (AWS, DigitalOcean, Linode), and proxy networks.
- Check physical location distance from the user's last confirmed legitimate transaction. Calculate velocity: if required travel speed between consecutive transactions exceeds 800 km/h (impossible travel), treat as high confidence Account Takeover (ATO) or credential stuffing.

### 3. Verification Protocol (Step-Up 2FA & Out-of-Band)
- Issue automated Out-of-Band (OOB) push notification with biometric authentication or registered SIM-bound OTP challenge.
- If OTP fails twice or customer triggers 'Not Me' from their mobile app, instantly move status to \`BLOCKED\` and freeze outbound fund transfers for 24 hours.

### 4. Remediation & Whitelisting
- Only whitelist the device if customer performs verified video KYC or confirms with two independent authentication factors.`
  },
  {
    id: 'DOC-102',
    title: 'Account Takeover (ATO) & Credential Stuffing Red Flags',
    category: 'POLICIES',
    tags: ['ato', 'credential_stuffing', 'brute_force', 'session_hijacking'],
    summary: 'Indicator matrix and investigation playbook for detecting unauthorized account compromises and session hijacking.',
    complianceRef: 'NIST SP 800-63B / PCI-DSS v4.0 Req 8.3',
    lastUpdated: '2026-01-15',
    content: `### Key Behavioral ATO Indicators:
1. **Password / Contact Info Change Prior to Large Transfer**: Email, phone number, or 2FA method modified within 72 hours before a high-value withdrawal or P2P transfer.
2. **User Agent & Header Inconsistencies**: Request headers indicating automated headless browsers (e.g., Puppeteer, Selenium, Playwright) or mismatched canvas fingerprint vs reported OS.
3. **Bursty Failed Login Attempts**: More than 3 failed authentication or PIN attempts in quick succession followed by an immediate authorization from a foreign ASN.
4. **Mule Account Beneficiary**: Funds routed to newly added beneficiaries or high-risk crypto peer-to-peer / digital wallet merchant category codes (MCC 6051 / MCC 7995).

### Investigator Action Table:
- **Score 75-89**: Require mandatory step-up 2FA and alert customer via registered SMS.
- **Score 90+**: Automatically freeze the transaction, trigger fraud alert ticket, and invalidate active JWT sessions across all endpoints.`
  },
  {
    id: 'DOC-103',
    title: 'Digital Payments Security & RBI Master Directions (2024-2026)',
    category: 'REGULATORY_COMPLIANCE',
    tags: ['rbi', 'compliance', 'cooling_off_period', 'velocity_limits', 'sar'],
    summary: 'Mandatory central bank regulatory guidelines for digital payment risk containment, cooling-off periods, and suspicious transaction reporting.',
    complianceRef: 'RBI/2024-25/112 DPSS.CO.OD.No',
    lastUpdated: '2026-03-01',
    content: `### Statutory Safeguards for Digital Payment Service Providers:
1. **New Beneficiary Cooling-Off Period**: For newly registered UPI VPAs or bank accounts, limit transaction value to ₹5,000 for the first 2 hours and ₹50,000 for the first 24 hours.
2. **Dynamic Risk-Based Authentication (RBA)**: Payment switches must dynamically adjust friction (biometric / tokenized OTP) when anomaly score exceeds baseline threshold (Score > 65).
3. **Suspicious Activity Report (SAR) Filing**:
   - Any transaction sequence with cumulative value >= ₹1,000,000 suspected of money laundering, mule routing, or cyber fraud must be reported to the Financial Intelligence Unit (FIU-IND) within 7 working days.
4. **Customer Liability Shield**: If fraud is reported by the customer within 3 days of unauthorized alert, customer liability is zero, provided there was no negligence in sharing credentials.`
  },
  {
    id: 'DOC-104',
    title: 'Money Mule Network & Rapid Velocity Funneling Detection',
    category: 'POLICIES',
    tags: ['mule_accounts', 'velocity', 'p2p_funneling', 'aml'],
    summary: 'Techniques for identifying accounts used to rapidly receive and disperse illicit funds from phishing or cyber scams.',
    complianceRef: 'FATF Guidance on Digital Identity / AML-2026',
    lastUpdated: '2026-01-20',
    content: `### Money Mule Characteristics:
- **In-and-Out Velocity**: Rapid layering where substantial funds are credited via UPI / IMPS and debited within under 180 seconds to multiple disparate accounts or crypto off-ramps.
- **Dormant-to-Hyperactive Transition**: An account dormant for >6 months suddenly processing tens of thousands in volume across midnight hours (01:00 - 05:00 AM).
- **Multiple Source Aggregation**: Many small P2P incoming transfers consolidated into a single large outgoing wire or merchant purchase.

### Enforcement Rules:
- Trigger rule \`RULE_VELOCITY_RAPID_IN_OUT\` (Score Modifier: +45).
- Freeze both incoming and outgoing channels upon 2nd consecutive flagged transfer pending manual compliance review.`
  },
  {
    id: 'DOC-105',
    title: 'Card Testing & Micro-Transaction Brute Force SOP',
    category: 'INVESTIGATION_SOP',
    tags: ['card_testing', 'bin_attack', 'micro_charges', 'merchant_risk'],
    summary: 'Protocol for mitigating automated BIN attacks and small nominal authorization bursts used to validate stolen credit card credentials.',
    complianceRef: 'PCI-DSS v4.0 Req 6.4 / ISO 8583 Fraud Mitigation',
    lastUpdated: '2026-02-18',
    content: `### Detection Mechanism:
- Sequence of 3+ low-value transactions (₹1 - ₹100 or $1 - $5) across diverse merchant endpoints within 300 seconds.
- Rapid succession of card expiry date or CVV mismatches followed by an exact match authorization.

### Remediation:
- Temporarily block card token for 30 minutes.
- Require CAPTCHA / Proof of Work on checkout API gateway for repeated merchant requests from the same client IP range.`
  }
];
