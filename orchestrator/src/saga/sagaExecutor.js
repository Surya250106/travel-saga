const sagaSteps = require("./sagaSteps");
const sagaRepository = require("../db/sagaRepository");
const sagaLogger = require("../db/sagaLogger");

const { SAGA_STATUS } = require("../utils/constants");

/**
 * Executes a booking saga using orchestration-based Saga pattern
 */
async function executeSaga(sagaId, payload) {
  const context = {
    sagaId,
    payload: {
      ...payload,
      sagaId
    },
    results: {},
    executedSteps: [] // Track successfully completed steps
  };

  try {
    // Mark saga as IN_PROGRESS
    await sagaRepository.updateSaga(
      sagaId,
      SAGA_STATUS.IN_PROGRESS,
      "START"
    );

    // Execute forward steps sequentially
    for (const step of sagaSteps) {
      // Log step start
      await sagaLogger.logSagaStep(
        sagaId,
        step.name,
        "STARTED"
      );

      // Execute step action
      await step.action(context);

      // Track completed step
      context.executedSteps.push(step);

      // Log step completion
      await sagaLogger.logSagaStep(
        sagaId,
        step.name,
        "COMPLETED"
      );

      // Update saga progress
      await sagaRepository.updateSaga(
        sagaId,
        SAGA_STATUS.IN_PROGRESS,
        step.name
      );
    }

    // All steps succeeded
    await sagaRepository.updateSaga(
      sagaId,
      SAGA_STATUS.COMPLETED,
      "DONE"
    );

  } catch (error) {
    console.error(`❌ Saga ${sagaId} failed:`, error.message);

    // Log saga failure
    await sagaLogger.logSagaStep(
      sagaId,
      "SAGA",
      "FAILED",
      error.message
    );

    // Compensate ONLY completed steps in reverse order
    for (const step of [...context.executedSteps].reverse()) {
      try {
        await sagaLogger.logSagaStep(
          sagaId,
          step.name,
          "COMPENSATION_STARTED"
        );

        await step.compensation(context);

        await sagaLogger.logSagaStep(
          sagaId,
          step.name,
          "COMPENSATION_COMPLETED"
        );
      } catch (compError) {
        console.error(
          `⚠️ Compensation failed for ${step.name}:`,
          compError.message
        );

        await sagaLogger.logSagaStep(
          sagaId,
          step.name,
          "COMPENSATION_FAILED",
          compError.message
        );
      }
    }

    // Mark saga as FAILED
    await sagaRepository.updateSaga(
      sagaId,
      SAGA_STATUS.FAILED,
      "FAILED"
    );
  }
}

module.exports = {
  executeSaga
};
