# HackersvellA — Diagrams (Mermaid)

## System Architecture
```mermaid
graph TD
  Browser[User Browser / App]
  CDN[CloudFront CDN]
  WebApp[Frontend (Flutter Web)]
  API[Backend API (Node.js / Express)]
  Supabase[(Supabase - Postgres + Auth)]
  Orchestrator[Orchestrator (Docker / K8s)]
  Registry[ACR / Private Registry]
  LabHost[Lab Host VMs]
  KeyVault[Azure Key Vault]
  Storage[S3 / Supabase Storage]

  Browser --> CDN --> WebApp --> API
  API --> Supabase
  API --> Orchestrator
  Orchestrator --> Registry
  Orchestrator --> LabHost
  API --> KeyVault
  WebApp --> KeyVault
  WebApp --> Storage
```

## Lab Launch Flow
```mermaid
sequenceDiagram
  participant Student
  participant UI
  participant API
  participant Orchestrator
  participant DockerHost
  Student->>UI: Click Launch Lab
  UI->>API: POST /api/labs/launch
  API->>Orchestrator: validate & enqueue
  Orchestrator->>Registry: pull image
  Orchestrator->>DockerHost: create network & start container
  Orchestrator->>DockerHost: inject ephemeral flag
  Orchestrator-->>API: instance ready (wsUrl)
  API-->>UI: instance ready (wsUrl)
  UI-->>Student: connect to terminal (ws)
```

## CI/CD Pipeline (high level)
```mermaid
flowchart LR
  Dev[Developer Push] --> GH[GitHub Actions]
  GH --> Build[Test & Lint]
  Build --> Scan[Trivy/Clair Scan]
  Scan --> Sign[Sign Artifacts (GPG)]
  Sign --> Deploy[Deploy to Azure & Supabase]
  Deploy --> Monitor[Prometheus / Grafana]
```

## Flag Verification Logic
```mermaid
sequenceDiagram
  participant Student
  participant UI
  participant API
  participant DB
  Student->>UI: Submit flag
  UI->>API: POST /api/labs/:id/submit-flag
  API->>DB: fetch hashed_flag for instance
  API->>API: hash(submitted_flag) == stored_hash?
  API-->>UI: { correct: true/false, points }
```

