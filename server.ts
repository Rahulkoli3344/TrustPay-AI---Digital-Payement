import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/dbStore';
import { evaluateTransactionRisk } from './server/fraudEngine';
import { FRAUD_KNOWLEDGE_ARTICLES } from './server/knowledgeBase';
import { 
  askFraudRAGKnowledgeAI, 
  generateAIFraudSummary, 
  investigateTransactionAI 
} from './server/geminiService';
import { AuditLog, FraudRule, Transaction } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ----------------------------------------------------
  // Spring Boot-style REST API Endpoints (/api/v1/*)
  // ----------------------------------------------------

  // 1. Health Check
  app.get('/api/v1/health', (req, res) => {
    res.json({
      status: 'UP',
      service: 'TrustPay AI Fraud Detection & Risk Intelligence Platform',
      version: '2.5.0-RELEASE',
      timestamp: new Date().toISOString()
    });
  });

  // 2. System Statistics
  app.get('/api/v1/stats', (req, res) => {
    // Dynamic recalculation of stats from current DB state
    const txs = db.transactions;
    const suspiciousCount = txs.filter(t => t.riskLevel === 'HIGH' || t.riskLevel === 'CRITICAL').length;
    const confirmedCount = txs.filter(t => t.status === 'CONFIRMED_FRAUD').length;
    const totalPrevented = txs
      .filter(t => t.status === 'CONFIRMED_FRAUD' || t.status === 'BLOCKED')
      .reduce((sum, t) => sum + t.amount, 3200000);
    const avgScore = txs.length > 0 
      ? Math.round(txs.reduce((sum, t) => sum + t.riskScore, 0) / txs.length)
      : 25;

    res.json({
      ...db.stats,
      suspiciousTransactions: suspiciousCount,
      confirmedFraud: confirmedCount,
      totalFraudPrevented: totalPrevented,
      avgRiskScore: avgScore,
      totalTransactions: 12482 + txs.length - 5,
    });
  });

  // 3. Users list & profiles
  app.get('/api/v1/users', (req, res) => {
    res.json(db.users);
  });

  app.get('/api/v1/users/:id', (req, res) => {
    const user = db.users.find(u => u.id === req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  });

  // 4. Transactions List (with filters, search, risk levels)
  app.get('/api/v1/transactions', (req, res) => {
    const { 
      status, 
      riskLevel, 
      customerId, 
      search, 
      minAmount, 
      maxAmount, 
      sort = 'desc' 
    } = req.query;

    let results = [...db.transactions];

    if (customerId) {
      results = results.filter(t => t.customerId === customerId);
    }
    if (status && status !== 'ALL') {
      results = results.filter(t => t.status === status);
    }
    if (riskLevel && riskLevel !== 'ALL') {
      results = results.filter(t => t.riskLevel === riskLevel);
    }
    if (minAmount) {
      results = results.filter(t => t.amount >= Number(minAmount));
    }
    if (maxAmount) {
      results = results.filter(t => t.amount <= Number(maxAmount));
    }
    if (search) {
      const q = String(search).toLowerCase();
      results = results.filter(t => 
        t.id.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.merchantName.toLowerCase().includes(q) ||
        t.paymentMethod.toLowerCase().includes(q) ||
        t.location.city.toLowerCase().includes(q)
      );
    }

    // Sort by timestamp
    results.sort((a, b) => {
      const timeA = new Date(a.timestamp).getTime();
      const timeB = new Date(b.timestamp).getTime();
      return sort === 'asc' ? timeA - timeB : timeB - timeA;
    });

    res.json(results);
  });

  // 5. Get Single Transaction
  app.get('/api/v1/transactions/:id', (req, res) => {
    const tx = db.transactions.find(t => t.id === req.params.id);
    if (!tx) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    res.json(tx);
  });

  // 6. Simulate / Create a Live Transaction (Runs Fraud Engine, Anomaly Detection & AI)
  app.post('/api/v1/transactions/simulate', async (req, res) => {
    try {
      const body = req.body;
      const customer = db.users.find(u => u.id === body.customerId) || db.users[0];
      
      const newTxId = `TXN${10246 + db.transactions.length}`;
      const customerPastTxs = db.transactions.filter(t => t.customerId === customer.id);

      // Run real-time fraud scoring engine
      const evalResult = evaluateTransactionRisk(
        { ...body, timestamp: new Date().toISOString() },
        customer,
        db.fraudRules,
        customerPastTxs
      );

      const newTransaction: Transaction = {
        id: newTxId,
        customerId: customer.id,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        amount: Number(body.amount) || 5000,
        currency: body.currency || 'INR',
        paymentMethod: body.paymentMethod || 'UPI',
        merchantName: body.merchantName || 'Digital Merchant Co.',
        merchantCategory: body.merchantCategory || 'E-Commerce & Retail',
        timestamp: new Date().toISOString(),
        status: evalResult.recommendedAction === 'APPROVED' ? 'APPROVED' :
                evalResult.recommendedAction === 'BLOCKED' ? 'BLOCKED' :
                evalResult.recommendedAction === 'FLAGGED' ? 'FLAGGED' : 'UNDER_REVIEW',
        riskScore: evalResult.riskScore,
        riskLevel: evalResult.riskLevel,
        riskFactors: evalResult.riskFactors,
        anomalyDeviationPercent: evalResult.anomalyDeviationPercent,
        customerAvgAmount: customer.avgTxAmount || 2500,
        device: body.device || {
          deviceId: 'DEV-SIM-01',
          deviceName: 'Browser Client (Simulated)',
          ipAddress: '103.45.22.19',
          userAgent: 'Mozilla/5.0 (Windows NT 10.0)',
          isNewDevice: false,
          os: 'Windows 11',
          browser: 'Chrome 128',
          fingerprintHash: 'fp_sim_01'
        },
        location: body.location || {
          city: customer.homeLocation.city,
          country: customer.homeLocation.country,
          lat: 19.0760,
          lng: 72.8777,
          isNewLocation: false,
          ipCity: customer.homeLocation.city,
          ipCountry: customer.homeLocation.country
        },
        velocityMetrics: body.velocityMetrics || {
          txCountLast10Min: 1,
          totalAmountLast1Hour: Number(body.amount) || 5000,
          failedAuthAttemptsBeforeTx: 0,
          sameMerchantTxLast24h: 1
        },
        aiSummary: evalResult.summaryText,
        investigationNotes: []
      };

      // Generate enhanced AI summary if flagged
      if (newTransaction.riskLevel === 'HIGH' || newTransaction.riskLevel === 'CRITICAL') {
        const enrichedSummary = await generateAIFraudSummary(newTransaction);
        if (enrichedSummary) {
          newTransaction.aiSummary = enrichedSummary;
        }
      }

      // Add to store
      db.transactions.unshift(newTransaction);

      // Add audit log
      const newLog: AuditLog = {
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toISOString(),
        actor: { name: 'TrustPay Risk Engine', role: 'admin', email: 'system@trustpay.ai' },
        action: newTransaction.riskScore >= 65 ? 'TRANSACTION_FLAGGED' : 'TRANSACTION_PROCESSED',
        entityType: 'TRANSACTION',
        entityId: newTxId,
        details: `Simulated transaction ₹${newTransaction.amount.toLocaleString()} evaluated with Risk Score ${newTransaction.riskScore}/100 (${newTransaction.riskLevel}).`,
        ipAddress: newTransaction.device.ipAddress
      };
      db.auditLogs.unshift(newLog);

      res.status(201).json(newTransaction);
    } catch (err: any) {
      console.error('Error simulating transaction:', err);
      res.status(500).json({ error: err.message || 'Failed to simulate transaction' });
    }
  });

  // 7. Update Transaction Status (Analyst action: Resolve Legitimate, Confirm Fraud, Block, Step-Up 2FA)
  app.patch('/api/v1/transactions/:id/status', (req, res) => {
    const { id } = req.params;
    const { status, remarks, actorName, actorRole } = req.body;

    const tx = db.transactions.find(t => t.id === id);
    if (!tx) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    const previousStatus = tx.status;
    tx.status = status;
    tx.resolutionRemarks = remarks || tx.resolutionRemarks;
    tx.resolvedBy = actorName || 'Fraud Analyst';
    tx.resolvedAt = new Date().toISOString();

    if (remarks) {
      tx.investigationNotes.push({
        id: `NOTE-${Date.now()}`,
        analystId: 'USR-ANALYST',
        analystName: actorName || 'Fraud Analyst',
        timestamp: new Date().toISOString(),
        message: remarks,
        actionTaken: `Status changed from ${previousStatus} to ${status}`
      });
    }

    // Add audit log
    const log: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: { name: actorName || 'Fraud Analyst', role: actorRole || 'fraud_analyst', email: 'analyst@trustpay.ai' },
      action: `STATUS_UPDATED_${status}`,
      entityType: 'TRANSACTION',
      entityId: id,
      details: `Transaction ${id} marked as ${status}. Remarks: ${remarks || 'None'}`,
      ipAddress: '10.0.4.12'
    };
    db.auditLogs.unshift(log);

    res.json(tx);
  });

  // 8. Add Investigation Note
  app.post('/api/v1/transactions/:id/notes', (req, res) => {
    const { id } = req.params;
    const { message, analystName } = req.body;

    const tx = db.transactions.find(t => t.id === id);
    if (!tx) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    const newNote = {
      id: `NOTE-${Date.now()}`,
      analystId: 'USR-ANALYST',
      analystName: analystName || 'Ananya Verma (Analyst)',
      timestamp: new Date().toISOString(),
      message: message || ''
    };

    tx.investigationNotes.push(newNote);
    res.status(201).json(newNote);
  });

  // 9. Fraud Rules Management
  app.get('/api/v1/fraud-rules', (req, res) => {
    res.json(db.fraudRules);
  });

  app.post('/api/v1/fraud-rules', (req, res) => {
    const newRule: FraudRule = {
      id: `RULE-${Date.now().toString().slice(-4)}`,
      name: req.body.name || 'Custom Rule',
      description: req.body.description || '',
      category: req.body.category || 'AMOUNT_THRESHOLD',
      conditionType: req.body.conditionType || 'GREATER_THAN',
      thresholdValue: req.body.thresholdValue || 50000,
      action: req.body.action || 'FLAG_FOR_REVIEW',
      riskScoreModifier: Number(req.body.riskScoreModifier) || 20,
      isEnabled: req.body.isEnabled !== false,
      priority: Number(req.body.priority) || 2,
      triggeredCount: 0,
      createdAt: new Date().toISOString()
    };

    db.fraudRules.unshift(newRule);

    db.auditLogs.unshift({
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: { name: 'Admin', role: 'admin', email: 'admin.risk@trustpay.ai' },
      action: 'RULE_CREATED',
      entityType: 'FRAUD_RULE',
      entityId: newRule.id,
      details: `Created new fraud rule: "${newRule.name}"`,
      ipAddress: '10.0.1.5'
    });

    res.status(201).json(newRule);
  });

  app.patch('/api/v1/fraud-rules/:id', (req, res) => {
    const rule = db.fraudRules.find(r => r.id === req.params.id);
    if (!rule) {
      return res.status(404).json({ error: 'Rule not found' });
    }

    Object.assign(rule, req.body);

    db.auditLogs.unshift({
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: { name: 'Admin', role: 'admin', email: 'admin.risk@trustpay.ai' },
      action: 'RULE_MODIFIED',
      entityType: 'FRAUD_RULE',
      entityId: rule.id,
      details: `Modified rule "${rule.name}" (Enabled: ${rule.isEnabled})`,
      ipAddress: '10.0.1.5'
    });

    res.json(rule);
  });

  app.delete('/api/v1/fraud-rules/:id', (req, res) => {
    const idx = db.fraudRules.findIndex(r => r.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Rule not found' });
    }
    const [deleted] = db.fraudRules.splice(idx, 1);
    res.json({ message: 'Rule deleted', rule: deleted });
  });

  // 10. Audit Logs
  app.get('/api/v1/audit-logs', (req, res) => {
    res.json(db.auditLogs);
  });

  // 11. Knowledge Base Articles
  app.get('/api/v1/knowledge-base', (req, res) => {
    res.json(FRAUD_KNOWLEDGE_ARTICLES);
  });

  // 12. AI Features
  // 12a. AI Fraud Investigation Assistant ("Why was transaction TXN10245 flagged?")
  app.post('/api/v1/ai/investigate', async (req, res) => {
    try {
      const { transactionId, question } = req.body;
      const tx = db.transactions.find(t => t.id === transactionId);
      if (!tx) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      const history = db.transactions.filter(t => t.customerId === tx.customerId && t.id !== tx.id);
      const investigation = await investigateTransactionAI(
        tx, 
        history, 
        question || `Why was transaction ${tx.id} flagged with risk score ${tx.riskScore}?`
      );

      res.json(investigation);
    } catch (err: any) {
      console.error('AI Investigation API error:', err);
      res.status(500).json({ error: err.message || 'AI Investigation failed' });
    }
  });

  // 12b. RAG Knowledge Assistant ("What should I check when high-value tx from new device is detected?")
  app.post('/api/v1/ai/rag', async (req, res) => {
    try {
      const { query, category } = req.body;
      if (!query) {
        return res.status(400).json({ error: 'Query is required' });
      }

      const ragResult = await askFraudRAGKnowledgeAI(query, category);
      res.json(ragResult);
    } catch (err: any) {
      console.error('AI RAG Knowledge API error:', err);
      res.status(500).json({ error: err.message || 'RAG Assistant failed' });
    }
  });

  // 12c. AI Fraud Summary
  app.post('/api/v1/ai/summarize', async (req, res) => {
    try {
      const { transactionId } = req.body;
      const tx = db.transactions.find(t => t.id === transactionId);
      if (!tx) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      const summary = await generateAIFraudSummary(tx);
      res.json({ summary });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Summary generation failed' });
    }
  });

  // 13. Reset / Seed Demo Data
  app.post('/api/v1/demo/seed', (req, res) => {
    db.seedInitialData();
    res.json({ message: 'Demo data reseeded successfully', transactionsCount: db.transactions.length });
  });

  // ----------------------------------------------------
  // Vite Middleware & SPA Fallback
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TrustPay AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
