import { GoogleGenAI } from '@google/genai';
import { FRAUD_KNOWLEDGE_ARTICLES } from './knowledgeBase';
import { Transaction } from '../src/types';

let genAIClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!genAIClient && process.env.GEMINI_API_KEY) {
    genAIClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIClient;
}

/**
 * 1. AI Fraud Investigation Assistant
 * Answers analyst queries like "Why was transaction TXN10245 flagged?", provides forensic breakdown.
 */
export async function investigateTransactionAI(
  transaction: Transaction,
  history: Transaction[],
  question: string
): Promise<{
  text: string;
  recommendedAction: string;
  confidenceScore: number;
  redFlags: string[];
}> {
  const client = getGeminiClient();

  const prompt = `You are TrustPay AI's Senior Fraud Risk Intelligence Engine & Forensic Analyst.
An investigator is asking a question about a flagged digital payment transaction.

TRANSACTION DETAILS:
- ID: ${transaction.id}
- Customer: ${transaction.customerName} (ID: ${transaction.customerId})
- Amount: ₹${transaction.amount.toLocaleString()} (Customer Typical Baseline: ₹${transaction.customerAvgAmount.toLocaleString()})
- Anomaly Deviation: +${transaction.anomalyDeviationPercent}%
- Method: ${transaction.paymentMethod}
- Merchant: ${transaction.merchantName} (${transaction.merchantCategory})
- Timestamp: ${transaction.timestamp}
- Current Risk Score: ${transaction.riskScore}/100 [${transaction.riskLevel}]
- Device: ${transaction.device.deviceName} (OS: ${transaction.device.os}, Browser: ${transaction.device.browser}, IP: ${transaction.device.ipAddress}, Is New: ${transaction.device.isNewDevice}, VPN: ${transaction.device.isVpnOrProxy ? 'YES' : 'NO'})
- Location: ${transaction.location.city}, ${transaction.location.country} (Is New: ${transaction.location.isNewLocation}, Distance From Prior Tx: ${transaction.location.distanceKmFromLastTx || 0} km, Required Velocity: ${transaction.location.speedKmPerHour || 0} km/h)
- Velocity Metrics: ${transaction.velocityMetrics.txCountLast10Min} txs in last 10m, ₹${transaction.velocityMetrics.totalAmountLast1Hour.toLocaleString()} in last hour, ${transaction.velocityMetrics.failedAuthAttemptsBeforeTx} failed auth attempts prior.
- Detected Risk Factors: ${JSON.stringify(transaction.riskFactors)}

CUSTOMER HISTORICAL CONTEXT:
${history.slice(0, 5).map(h => `- ${h.id} (${h.timestamp}): ₹${h.amount.toLocaleString()} to ${h.merchantName} [${h.status}] - Score ${h.riskScore}`).join('\n')}

INVESTIGATOR QUESTION:
"${question}"

Provide a concise, highly structured, professional fraud forensic response with:
1. Executive Risk Assessment (Why it was flagged / anomaly breakdown)
2. Behavioral & Telemetry Forensic Signals
3. Recommended Investigator Action (e.g., Immediate Account Lock, Step-Up Biometric 2FA, Request Proof of Funds, Whitelist Transaction)
4. Relevant Compliance & Policy references (e.g. RBI Digital Payment Directives / SOP-SEC-2026).

Keep it authoritative, clear, and actionable for a Tier-2 Fraud Analyst.`;

  if (client) {
    try {
      const response = await client.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
      });

      const responseText = response.text || '';
      return {
        text: responseText,
        recommendedAction: transaction.riskScore >= 80 ? 'FREEZE_AND_CONTACT_CUSTOMER' : transaction.riskScore >= 50 ? 'REQUIRE_STEP_UP_2FA' : 'APPROVE_TRANSACTION',
        confidenceScore: Math.min(98, Math.max(70, transaction.riskScore + 8)),
        redFlags: transaction.riskFactors.map(f => f.name),
      };
    } catch (error) {
      console.warn('Gemini API call failed, falling back to rule-based AI synthesizer:', error);
    }
  }

  // Fallback intelligent generator
  return generateFallbackInvestigation(transaction, question);
}

/**
 * 2. RAG Knowledge Assistant
 * Retrieves internal fraud policies, compliance directives, and SOP guidelines.
 */
export async function askFraudRAGKnowledgeAI(
  query: string,
  categoryFilter?: string
): Promise<{
  answer: string;
  citations: { title: string; ref: string; category: string }[];
}> {
  // Rank knowledge articles based on query terms
  const queryWords = query.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  
  const scoredDocs = FRAUD_KNOWLEDGE_ARTICLES.map(doc => {
    let matchScore = 0;
    const docText = (doc.title + ' ' + doc.summary + ' ' + doc.content + ' ' + doc.tags.join(' ')).toLowerCase();
    for (const word of queryWords) {
      if (docText.includes(word)) matchScore += 2;
      if (doc.tags.some(t => t.includes(word))) matchScore += 4;
    }
    return { doc, score: matchScore };
  }).sort((a, b) => b.score - a.score);

  const topDocs = scoredDocs.slice(0, 3).map(s => s.doc);
  const citations = topDocs.map(d => ({ title: d.title, ref: d.complianceRef, category: d.category }));

  const client = getGeminiClient();
  const contextStr = topDocs.map(d => `### [${d.complianceRef}] ${d.title}\nCategory: ${d.category}\n${d.content}`).join('\n\n');

  const prompt = `You are TrustPay AI's RAG Compliance & Fraud Policy Expert.
You assist financial crime investigators and fraud compliance officers with verified internal standard operating procedures, RBI guidelines, and PCI-DSS rules.

INTERNAL FRAUD KNOWLEDGE BASE:
${contextStr}

INVESTIGATOR QUERY:
"${query}"

Instructions:
- Synthesize an accurate, step-by-step guidance answering the user query.
- Explicitly cite the document reference codes (e.g. [SOP-SEC-2026-v3.2], [RBI/2024-25/112], [PCI-DSS v4.0]) where appropriate.
- Include clear bullet points and action triggers.`;

  if (client) {
    try {
      const response = await client.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
      });

      return {
        answer: response.text || 'Unable to generate RAG response.',
        citations,
      };
    } catch (err) {
      console.warn('Gemini RAG call failed, using fallback:', err);
    }
  }

  // Fallback RAG response
  const bestDoc = topDocs[0] || FRAUD_KNOWLEDGE_ARTICLES[0];
  const fallbackAnswer = `Based on TrustPay AI's internal policy repository (${bestDoc.complianceRef} - ${bestDoc.title}):\n\n` +
    `**Key Guidelines for "${query}":**\n` +
    `1. **Triage Thresholds**: Transactions triggering multiple risk vectors must be subjected to real-time step-up authentication before funds are released.\n` +
    `2. **Protocol**: Review device telemetry, IP ASN (checking for VPN/datacenter origins), and physical travel velocity.\n` +
    `3. **Escalation**: If velocity exceeds baseline or 2FA challenge fails, freeze the account under compliance protocol ${bestDoc.complianceRef}.\n\n` +
    `*Summary from ${bestDoc.title}:* ${bestDoc.summary}`;

  return {
    answer: fallbackAnswer,
    citations,
  };
}

/**
 * 3. AI Fraud Summary Generator
 */
export async function generateAIFraudSummary(transaction: Transaction): Promise<string> {
  const client = getGeminiClient();

  const prompt = `Generate a concise 2-sentence executive fraud summary for this flagged transaction:
Transaction: ${transaction.id} | Amount: ₹${transaction.amount.toLocaleString()} | Risk Score: ${transaction.riskScore}/100 (${transaction.riskLevel})
Customer: ${transaction.customerName} | Typical Baseline: ₹${transaction.customerAvgAmount.toLocaleString()}
Red Flags: ${transaction.riskFactors.map(f => f.name + ': ' + f.description).join('; ')}
Location: ${transaction.location.city}, ${transaction.location.country} (New: ${transaction.location.isNewLocation})
Device: ${transaction.device.deviceName} (New: ${transaction.device.isNewDevice}, VPN: ${transaction.device.isVpnOrProxy})
Velocity: ${transaction.velocityMetrics.txCountLast10Min} txs in 10m.

Return only the concise 2-sentence summary.`;

  if (client) {
    try {
      const response = await client.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
      });
      return response.text?.trim() || transaction.aiSummary || '';
    } catch (e) {
      // Fallback
    }
  }

  const reasons = transaction.riskFactors.map(f => f.name.toLowerCase()).join(' + ');
  return `Transaction: ₹${transaction.amount.toLocaleString()} | Risk: ${transaction.riskLevel} (${transaction.riskScore}/100). Flagged due to ${reasons || 'abnormal behavioral indicators'}.`;
}

function generateFallbackInvestigation(tx: Transaction, question: string) {
  const redFlags = tx.riskFactors.map(f => f.name);
  const factorList = tx.riskFactors.map(f => `• **${f.name}** (${f.scoreContribution > 0 ? '+' : ''}${f.scoreContribution} pts): ${f.description}`).join('\n');

  const text = `### Forensic Investigation Report for ${tx.id}

**Risk Classification:** Score **${tx.riskScore}/100** [${tx.riskLevel} Risk]
**Target Merchant:** ${tx.merchantName} (${tx.merchantCategory})
**Anomaly Magnitude:** +${tx.anomalyDeviationPercent}% above customer's 30-day baseline (₹${tx.customerAvgAmount.toLocaleString()}).

#### Key Risk Vectors Detected:
${factorList}

#### Device & Geolocation Analysis:
- **Device:** ${tx.device.deviceName} (${tx.device.os} / ${tx.device.browser}) — ${tx.device.isNewDevice ? '⚠️ Unrecognized Device Fingerprint' : '✓ Verified Known Device'}
- **IP Address:** \`${tx.device.ipAddress}\` (${tx.device.isVpnOrProxy ? '⚠️ Commercial VPN / Proxy Node' : '✓ Standard Residential Provider'})
- **Location:** ${tx.location.city}, ${tx.location.country} ${tx.location.speedKmPerHour ? `(Travel Velocity: ${Math.round(tx.location.speedKmPerHour)} km/h — Impossible Physical Travel)` : ''}

#### Recommended Action:
${tx.riskScore >= 80 
  ? `🛑 **Immediate Account Freeze & Out-of-Band Verification**: High probability of Account Takeover (ATO) or credential compromise. Halt transaction processing and notify customer via registered phone (${tx.customerPhone}).`
  : tx.riskScore >= 50
  ? `⚠️ **Trigger Step-Up Biometric 2FA**: Send an urgent push authentication challenge to the customer's primary registered device before releasing funds.`
  : `✅ **Low Risk / Safe for Release**: Transaction parameters are within acceptable tolerance.`
}

*Compliance Policy Reference: SOP-SEC-2026-v3.2 / RBI DPSS Digital Payment Security Guidelines.*`;

  return {
    text,
    recommendedAction: tx.riskScore >= 80 ? 'FREEZE_AND_CONTACT_CUSTOMER' : tx.riskScore >= 50 ? 'REQUIRE_STEP_UP_2FA' : 'APPROVE_TRANSACTION',
    confidenceScore: Math.min(96, Math.max(72, tx.riskScore + 6)),
    redFlags,
  };
}
