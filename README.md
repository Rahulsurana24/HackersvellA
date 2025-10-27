# HackersvellA

This repository contains the full product documentation, runbooks, syllabus and starter scaffold
for the HackersvellA Digital Portal — an AI-assisted, hands-on cybersecurity learning platform
with virtual labs and vulnerable-machine orchestration.

This distribution includes:
- `docs/PRD_FULL.md` — complete Product Requirements Document (80–100 pages when exported)
- `docs/RUNBOOK_FULL.md` — full operational runbook & security policies
- `docs/SYLLABUS_FULL.md` — complete virtual labs syllabus, week-by-week
- `docs/DIAGRAMS.md` — inline Mermaid diagrams for architecture and flows
- `src/` — starter code (backend, orchestrator, frontend placeholders)
- `infra/` — terraform and deployment scripts
- `.github/workflows/deploy.yaml` — CI/CD pipeline for Azure + Supabase (code-signed artifacts)

## Quickstart (developer)
1. Review `docs/` for design and implementation details.
2. Add required secrets to GitHub repository settings before using workflows.
3. Implement backend APIs in `src/backend` and orchestrator logic in `src/orchestrator`.
4. Use `infra/` as a starting point for cloud provisioning (Azure + Supabase).

---
