const express = require("express");
const router = express.Router();

const createUUID = require("../utils/uuid");
const { SAGA_STATUS } = require("../utils/constants");

const sagaRepository = require("../db/sagaRepository");
const sagaExecutor = require("../saga/sagaExecutor");

/**
 * POST /bookings
 * Starts a new booking saga
 */
router.post("/", async (req, res) => {
  const sagaId = createUUID();
  const payload = req.body;

  try {
    // 1. Create saga record
    await sagaRepository.createSaga(sagaId);

    // 2. Start saga asynchronously
    sagaExecutor.executeSaga(sagaId, payload)
      .catch(err => {
        console.error("Saga execution failed:", err.message);
      });

    // 3. Respond immediately
    return res.status(201).json({
      sagaId,
      status: SAGA_STATUS.STARTED
    });

  } catch (err) {
    console.error("Failed to create saga:", err.message);
    return res.status(500).json({
      error: "Failed to start booking saga"
    });
  }
});

/**
 * GET /bookings/:sagaId
 * Returns current saga status and details
 */
router.get("/:sagaId", async (req, res) => {
  const { sagaId } = req.params;

  try {
    const saga = await sagaRepository.getSagaById(sagaId);

    if (!saga) {
      return res.status(404).json({ error: "Saga not found" });
    }

    return res.status(200).json({
      sagaId: saga.saga_id,
      status: saga.status,
      createdAt: saga.created_at,
      currentStep: saga.current_step
    });

  } catch (err) {
    console.error("Failed to fetch saga:", err.message);
    return res.status(500).json({
      error: "Failed to fetch saga"
    });
  }
});

module.exports = router;
