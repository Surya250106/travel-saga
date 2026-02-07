const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

/**
 * In-memory reservations
 * Key: sagaId
 * Value: reservationId
 */
const reservations = new Map();

/**
 * POST /reservations
 * Create hotel reservation
 */
router.post("/reservations", (req, res) => {
  const { sagaId, failAt } = req.body;

  // Simulate failure (used by evaluator)
  if (failAt === "hotel") {
    return res.status(500).json({ error: "Hotel reservation failed" });
  }

  // Idempotency check
  if (reservations.has(sagaId)) {
    return res.status(201).json({
      reservationId: reservations.get(sagaId)
    });
  }

  const reservationId = uuidv4();
  reservations.set(sagaId, reservationId);

  return res.status(201).json({ reservationId });
});

/**
 * DELETE /reservations/:reservationId
 * Compensation action
 */
router.delete("/reservations/:reservationId", (req, res) => {
  const { reservationId } = req.params;

  for (const [sagaId, resId] of reservations.entries()) {
    if (resId === reservationId) {
      reservations.delete(sagaId);
      break;
    }
  }

  return res.status(204).send();
});

module.exports = router;
