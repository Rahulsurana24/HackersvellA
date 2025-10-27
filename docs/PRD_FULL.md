
# HackersvellA — Product Requirements Document (FULL)

## Project Vision
HackersvellA is a cohort-based, AI-assisted cybersecurity learning platform that compresses 5 years of practical cybersecurity training into a 1-year intensive program for small cohorts (max 15 students). The platform combines curriculum, virtual labs, vulnerable-machine orchestration, AI mentoring, and career placement services.

### Objectives
- Deliver hands-on labs led by active industry practitioners.
- Provide AI-driven feedback and personalized learning paths.
- Ensure legal and ethical compliance for offensive-security practice.
- Equip graduates with demonstrable skills for hiring partners.

## Target Audience
- Students and graduates seeking entry into cybersecurity.
- Working professionals switching careers to infosec.
- Security practitioners seeking structured upskilling.
- Corporate training partners looking for cohort-based programs.

## Key Philosophy
- Real-world practice over theoretical lectures.
- Small cohort sizes for individual mentorship.
- Ethical hacking and compliance-first mindset.

---

## Global Design System (summary)
- Colors: Primary Black (#000000), Accent Red (#C62828), Neutral backgrounds (white / light gray).
- Typeface: Inter for UI, Poppins for headlines, Fira Code for code blocks.
- Spacing: 8px base grid, 16px card padding.
- Animations: subtle micro-interactions with 200–300ms durations.
- Accessibility: WCAG AA compliance, keyboard-first navigation, ARIA attributes for dynamic content.

---

## Full Tech Stack (concise mapping)
- Frontend: Flutter (web & mobile) for unified UI; React + Tailwind for admin console optional.
- Backend: Node.js (TypeScript recommended) with Express or NestJS.
- Auth & DB: Supabase (Postgres) for auth, RLS, and storage.
- Labs Orchestrator: Node.js using Docker SDK; evaluate gVisor/Firecracker for stronger isolation.
- Cloud: Azure (student credits) for VM hosts, ACR for registry, Key Vault for secrets.
- CI/CD: GitHub Actions with artifact signing and deploy steps to Azure & Supabase.
- AI Services: OpenAI / Azure OpenAI for Copilot and hint generation (rate-limit & cost control).
- Observability: Prometheus + Grafana + centralized logs (ELK or Azure Monitor).

---

## Page-by-Page Breakdown (high level)
### Public Portal (guest)
- Home: hero, CTAs (Apply / Brochure), quick stats
- About: mission, mentors, company info
- Phases: 5-phase program overview with phase codes
- Admissions: application, document upload, schedule exam
- Career Path: role ladder, hiring partners, resume builder
- Contact / Apply: contact form, SSO integration for login

### Student Experience
- Dashboard: current phase, progress, AI tip, upcoming items
- My Phases: module listing, content drip, lock icons
- Course Player: video + transcript + inline notes + AI hints
- Virtual Labs: terminal/editor, scenario, AI feedback, flag submission
- Vulnerable Machines: Hack-the-Box style, manifest-driven, ephemeral flags
- Assessment Center: exams, quizzes, proctoring options
- Certificates Page: downloadable PDFs with verification tokens
- Forums & Blog: peer discussion and institute content

### Teacher & Admin
- Teacher: course builder, lab uploader, grading UI, student heatmaps
- Admin: user management, system analytics, lab orchestration monitor

---

## Curriculum — 5 Phases (expanded)
Phase 1 — HV 700:51 — Ignition Protocol
- Networking fundamentals, Linux basics, Python automation, basic vulnerability scanning
- Modules, labs, quizzes, assessments

Phase 2 — HV 701:52 — CodeForge
- Advanced scripting, exploit development basics, payload crafting, automation tools

Phase 3 — HV 702:53 — Hack-Tech Titan
- Offensive AI, IoT exploitation, autonomous systems penetration

Phase 4 — HV 703:54 — BlackVector
- Malware dev concepts (MALDEV-X), reverse engineering, cryptography, digital forensics

Phase 5 — HV 704:55 — ByteWarriors
- CTF competitions, Red Team operations, bug bounty workflows, advanced tactics

---

## Admissions Workflow
- Document verification: 2–3 days
- Entrance exam: 2 hours (max 2 attempts)
- Technical interview: 45 minutes
- Onboarding: 1 week (payments, account setup, welcome kit)
- Selection criteria: technical aptitude (40%), problem-solving (30%), motivation (30%)

---

## Core Features (summary)
- Secure auth with SSO, role-based access control
- Curriculum & module content with content drip
- Inline notes and personal knowledge base
- Virtual labs with automated AI feedback
- Vulnerable machine orchestration with ephemeral flags
- Assessment engine and certificate issuance
- Gamification (leaderboards, badges)
- Career services and resume builder

---

## API Surface (high-level examples)
- `POST /api/auth/login`
- `GET /api/students/:id/dashboard`
- `POST /api/labs/launch`
- `GET /api/labs/status/:instanceId`
- `POST /api/labs/:instanceId/submit-flag`
- `GET /api/phases/:id/modules`
- `POST /api/notes`
- `GET /api/certificates`

(Full API reference included in docs/API_REFERENCE.md)
