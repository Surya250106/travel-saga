const db = require("./postgres");
const { SAGA_STATUS } = require("../utils/constants");

/**
 * Create a new saga record
 */
async function createSaga(sagaId) {
  await db.query(
    `
    INSERT INTO sagas (saga_id, status, current_step)
    VALUES ($1, $2, $3)
    `,
    [sagaId, SAGA_STATUS.STARTED, "NONE"]
  );
}

/**
 * Update saga status and current step
 */
async function updateSaga(sagaId, status, currentStep) {
  await db.query(
    `
    UPDATE sagas
    SET status = $2,
        current_step = $3,
        updated_at = NOW()
    WHERE saga_id = $1
    `,
    [sagaId, status, currentStep]
  );
}

/**
 * Get saga by ID
 */
async function getSagaById(sagaId) {
  const result = await db.query(
    `
    SELECT saga_id, status, current_step, created_at, updated_at
    FROM sagas
    WHERE saga_id = $1
    `,
    [sagaId]
  );

  return result.rows[0];
}

module.exports = {
  createSaga,
  updateSaga,
  getSagaById
};
