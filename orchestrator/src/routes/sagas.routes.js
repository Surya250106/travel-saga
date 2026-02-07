const express = require("express");
const router = express.Router();

const sagaLogger = require("../db/sagaLogger");

/**
 * GET /sagas/:sagaId/log
 * Returns saga execution history
 */
router.get("/:sagaId/log", async (req, res) => {
  const { sagaId } = req.params;

  try {
    const logs = await sagaLogger.getSagaLogs(sagaId);

    if (!logs || logs.length === 0) {
      return res.status(404).json({
        error: "No logs found for this saga"
      });
    }

    return res.status(200).json({
      sagaId,
      logs: logs.map(log => ({
        stepName: log.step_name,
        status: log.status,
        details: log.details,
        timestamp: log.created_at
      }))
    });

  } catch (err) {
    console.error("Failed to fetch saga logs:", err.message);
    return res.status(500).json({
      error: "Failed to fetch saga logs"
    });
  }
});

module.exports = router;
