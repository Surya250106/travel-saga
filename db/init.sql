-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- Table: sagas
-- Stores the current state of each saga instance
-- =====================================================
CREATE TABLE IF NOT EXISTS sagas (
  saga_id UUID PRIMARY KEY,
  status VARCHAR(255) NOT NULL,
  current_step VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- Table: saga_logs
-- Immutable audit log of all saga steps
-- =====================================================
CREATE TABLE IF NOT EXISTS saga_logs (
  log_id SERIAL PRIMARY KEY,
  saga_id UUID NOT NULL,
  step_name VARCHAR(255) NOT NULL,
  status VARCHAR(255) NOT NULL,
  details TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT fk_saga
    FOREIGN KEY (saga_id)
    REFERENCES sagas(saga_id)
    ON DELETE CASCADE
);
