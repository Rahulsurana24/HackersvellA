
# HackersvellA — Operational Runbook (FULL)

## Orchestrator Security Overview
- Always run untrusted challenge workloads with hard sandboxing: user namespace remapping, seccomp, AppArmor/SELinux, no-new-privileges
- Prefer microVMs (Firecracker) for pwn-style labs where kernel-level attacks possible
- Block default egress; only allow a controlled proxy for package updates (apt/pip)
- Inject ephemeral flags at runtime; never bake canonical flags into public images

## Manifest Validation & CI Scans
- Validate manifest schema on upload (YAML schema)
- CI pipeline runs Trivy/Clair image scans and SAST for orchestrator code
- Sign manifests and artifacts in CI; orchestrator verifies signature before launch

## Runtime Policies
- Concurrency limits: max global, per-batch, per-user
- Idle timeout and TTL enforcement
- Resource limits (CPU, RAM) and PID limits for each instance

## Observability & Monitoring
- Metrics: active_instances, failed_launches, avg_launch_time, hint_requests_total
- Logs: instance stdout/stderr, orchestrator events stream, API gateway logs
- Alerts: suspicious outbound traffic, high error rates, host resource exhaustion

## Incident Response Playbook
1. Auto-kill instance if critical heuristics triggered
2. Alert on-call via PagerDuty/Slack
3. Collect forensic artifacts: console logs, network pcap, container snapshot
4. Isolate host & rotate host credentials if compromise suspected
5. Postmortem & update runbooks

## Secrets & Rotation (summary)
- Store all secrets in Azure Key Vault (or HashiCorp Vault)
- Rotation cadence: high-impact (30d), medium (60d), low (90d)
- Emergency rotation: two-person approval and immediate rolling updates to services

## Backup & Retention
- Short-term logs retained 30 days, archived for 1 year
- DB backups nightly, test restores quarterly

## Daily / Weekly Ops
- Daily: review active instances and alerts
- Weekly: inspect suspicious activity logs, cleanup old images
- Monthly: rotation reports, DR drills

(See RUNBOOK_SECTIONS for deep-dive procedures and operational scripts)
