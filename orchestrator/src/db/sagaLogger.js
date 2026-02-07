const db = require("./postgres");

/**
 * Insert a saga log entry
 */
async function logSagaStep(sagaId, stepName, status, details = null) {
  await db.query(
    `
    INSERT INTO saga_logs (saga_id, step_name, status, details)
    VALUES ($1, $2, $3, $4)
    `,
    [sagaId, stepName, status, details]
  );
}

/**
 * Get saga logs ordered by time
 */
async function getSagaLogs(sagaId) {
  const result = await db.query(
    `
    SELECT step_name, status, details, created_at
    FROM saga_logs
    WHERE saga_id = $1
    ORDER BY created_at ASC
    `,
    [sagaId]
  );

  return result.rows;
}

module.exports = {
  logSagaStep,
  getSagaLogs
};
