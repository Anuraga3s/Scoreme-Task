# Workflow Decision System

## Overview
A configurable workflow decision engine that processes requests, evaluates rules, executes workflows, and maintains audit logs.

## Features
- Rule Engine (dynamic rules via config)
- Workflow Engine (state transitions)
- Retry mechanism for external services
- Manual review stage
- Idempotency support
- Audit logging
- Configurable workflows

## Architecture
Client → API → Workflow Engine → Rule Engine → External Service  
                        ↓  
                   State + Audit Logs  

## API Endpoints

### POST /api/workflow/process
Process a request

Example:
{
  "idempotencyKey": "123",
  "creditScore": 750,
  "income": 50000
}

### GET /api/workflow/logs
Fetch audit logs

## How to Run
npm install  
npm run dev  

## Test Cases Covered
- Valid request → Approved
- Invalid rule → Rejected
- External failure → Manual Review
- Duplicate request → Same response (idempotency)

## Future Improvements
- MongoDB persistence
- UI dashboard
- Distributed workflow engine