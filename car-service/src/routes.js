const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

/**
 * In-memory storage
 * Key: sagaId
 * Value: reservationId
 */
const reservations = new Map();

/**
 * Utility: sleep
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * POST /reservations
 * Creates a car reservation
 */
router.post("/reservations", async (req, res) => {
  const { sagaId, delayAt, failAt } = req.body;

  // Simulate delay (timeout test)
  if (delayAt === "car") {
    await sleep(35000);
  }

  // Simulate failure (optional)
  if (failAt === "car") {
    return res.status(500).json({ error: "Car reservation failed" });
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

  // Remove reservation if exists
  for (const [sagaId, resId] of reservations.entries()) {
    if (resId === reservationId) {
      reservations.delete(sagaId);
      break;
    }
  }

  return res.status(204).send();
});

module.exports = router;
