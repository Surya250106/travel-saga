const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

/**
 * In-memory storage
 * payments: sagaId -> paymentId
 * refunds: paymentId -> true
 */
const payments = new Map();
const refunds = new Set();

/**
 * POST /payments
 * Process a payment
 */
router.post("/payments", (req, res) => {
  const { sagaId, failAt } = req.body;

  // Simulate failure
  if (failAt === "payment") {
    return res.status(500).json({ error: "Payment processing failed" });
  }

  // Idempotency
  if (payments.has(sagaId)) {
    return res.status(201).json({
      paymentId: payments.get(sagaId)
    });
  }

  const paymentId = uuidv4();
  payments.set(sagaId, paymentId);

  return res.status(201).json({ paymentId });
});

/**
 * POST /refunds
 * Compensation action
 */
router.post("/refunds", (req, res) => {
  const { paymentId } = req.body;

  if (!paymentId) {
    return res.status(400).json({ error: "paymentId is required" });
  }

  // Idempotent refund
  if (refunds.has(paymentId)) {
    return res.status(201).json({ status: "already_refunded" });
  }

  refunds.add(paymentId);

  return res.status(201).json({ status: "refunded" });
});

module.exports = router;
