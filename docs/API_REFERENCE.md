# API Reference (selected endpoints)

## Auth
POST /api/auth/login
- body: { email, password }
- response: { token, user }

## Dashboard
GET /api/students/:id/dashboard
- response: { currentPhase, kpis, upcomingAssignments }

## Labs
POST /api/labs/launch
- body: { labId }
- response: { instanceId, wsUrl }

POST /api/labs/:instanceId/submit-flag
- body: { flag }
- response: { correct, points }

## Modules
GET /api/phases/:id/modules
- response: [{ moduleId, title, type, locked }]
