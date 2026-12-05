# CIS Architecture

## V1 design
Use one coordinator and a small set of bounded specialist agents. Execute sequentially on the current 8 GB Windows machine; concurrency is opt-in after resource tests.

### Control plane
- **Coordinator** — converts goals into tasks, selects specialists, checks dependencies, records decisions and requests approvals.
- **Task ledger** — task ID, status, owner, inputs, outputs, due date, cost estimate, approval state and evidence.
- **Artifact store** — versioned briefs, code, media, reports and final deliverables.
- **Audit log** — append-only record of tool calls, approvals, failures and deployment events.
- **Policy gate** — blocks external or irreversible actions until a matching approval is recorded.
- **Budget guard** — checks per-task and monthly limits before paid generation or API calls.

### Specialist agents
| Agent | Responsibility | Must return |
|---|---|---|
| Research | Audience, trends, competitors, sources | Findings with source URLs, date, confidence |
| SEO | Search intent, keyword clusters, technical audit | Keyword map and prioritized fixes |
| Product | User journeys, UX, retention loops | PRD, wireframes, acceptance tests |
| Developer | Site/app implementation | Code, tests, deployment notes |
| Content | Hooks, scripts, captions, storyboards | Source-backed scripts and variants |
| Media Producer | Visuals, voice, animation, edit plan | Shot list, assets, timing, export specs |
| Analyst | Funnel, engagement, revenue metrics | Dashboard spec and experiment readout |
| QA | Fact, accessibility, mobile, security and regression checks | Pass/fail report with evidence |
| Operations | Scheduling, releases, backups, incident handling | Runbook and change record |
| Monetization | Ad placement, policies, yield experiments | Compliance checklist and test plan |

### Data flow
1. Coordinator creates a task and records its constraints.
2. Research agent gathers evidence and identifies uncertainty.
3. Product/Content agent creates a proposed deliverable.
4. Developer/Media Producer creates the artifact.
5. QA checks it against explicit acceptance criteria.
6. Policy gate requests approval for publication, spending or production changes.
7. Coordinator records the result and metrics.

### Initial deployment stack
- Python 3.12+ and FastAPI for a small local API.
- SQLite for the first task ledger; migrate only when needed.
- Ollama for optional local inference, with CPU fallback on the known 8 GB machine.
- Supabase Cloud only for hosted shared data if needed; enforce Row Level Security.
- GitHub for source control and review.
- Canva / Descript / fal.ai / Runway as connected creative tools subject to account entitlements.

Do not run a full local Supabase stack or many containers on the current 8 GB machine without a measured need.

## Non-goals for V1
Kubernetes, microservices, Redis, Temporal, a large React frontend, autonomous self-approval, unattended publishing and unlimited parallel agents.
