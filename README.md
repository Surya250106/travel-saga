# Orchestrated Saga-Based Travel Booking System

## Overview
This project implements a **multi-service travel booking system** using the **Saga Orchestration Pattern**.  
It demonstrates how to manage **distributed transactions**, handle **failures**, execute **compensating actions**, and maintain **data consistency** across microservices without using two-phase commit (2PC).

The system simulates booking a **flight**, **hotel**, **car rental**, and **payment** through a centralized **orchestrator**.

---

## Architecture

### Services
- **orchestrator** – Central Saga coordinator
- **flight-service** – Flight reservations
- **hotel-service** – Hotel reservations
- **car-service** – Car rentals (includes timeout simulation)
- **payment-service** – Payments and refunds
- **db** – PostgreSQL (Saga state & logs)

### Saga Pattern
- **Orchestration-based Saga**
- Central orchestrator controls workflow
- Each step has a compensating transaction
- Saga state and logs are persisted in PostgreSQL

---

## Tech Stack
- Node.js (Express)
- PostgreSQL
- Docker & Docker Compose
- Axios (HTTP communication)

---

## Project Structure

```
travel-saga/
├── docker-compose.yml
├── .env.example
├── README.md
├── db/
│   └── init.sql
├── orchestrator/
├── flight-service/
├── hotel-service/
├── car-service/
└── payment-service/
```

---

## How to Run

### Prerequisites
- Docker
- Docker Compose

### Start the System
```bash
docker-compose up --build
```

Verify all containers are healthy:
```bash
docker ps
```

---

## Health Checks
```bash
curl http://localhost:3000/health
curl http://localhost:3001/health
curl http://localhost:3002/health
curl http://localhost:3003/health
curl http://localhost:3004/health
```

---

## API Usage

### Start a Booking (Happy Path)
```bash
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-123",
    "flightDetails": {},
    "hotelDetails": {},
    "carDetails": {}
  }'
```

### Check Booking Status
```bash
curl http://localhost:3000/bookings/{sagaId}
```

### View Saga Logs
```bash
curl http://localhost:3000/sagas/{sagaId}/log
```

---

## Failure & Compensation Tests

### Hotel Failure
```bash
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-456",
    "failAt": "hotel"
  }'
```

Expected:
- Saga status: FAILED
- Flight reservation is compensated

---

### Car Timeout (30s timeout)
```bash
curl -X POST http://localhost:3000/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-789",
    "delayAt": "car"
  }'
```

Expected:
- Saga status: FAILED
- Hotel and Flight compensations executed

---

## Database Schema

### sagas
| Column | Description |
|------|-------------|
| saga_id | Saga UUID |
| status | Current saga status |
| current_step | Last completed step |
| created_at | Creation timestamp |
| updated_at | Last update |

### saga_logs
| Column | Description |
|------|-------------|
| saga_id | Related saga |
| step_name | Step name |
| status | Step status |
| details | Error or info |
| created_at | Timestamp |

---

## Key Concepts Demonstrated
- Orchestration-based Saga Pattern
- Compensating transactions
- Idempotent service APIs
- Distributed failure handling
- Timeout management
- Persistent saga state & audit logs

---

## Notes
- Participant services use in-memory storage (by design)
- Only orchestrator persists state
- No secrets committed (see `.env.example`)

---

## Author
Saga Orchestration Project – Backend Distributed Systems Demo
