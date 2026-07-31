# PRODUCT.md — Kopilot

## What it is
Kopilot is an open-source (MIT), self-hosted AI agent for Kubernetes operations.
A LangGraph supervisor routes natural-language requests to six YAML-defined
skill sub-agents (security, administration, networking, monitoring,
troubleshooting, cost optimization) that investigate a cluster with real
kubectl/helm commands through one audited executor.

## Unique mechanism
Every command passes a safety gate before execution. Read-only commands run
freely; destructive commands (delete, drain, cordon, taint, patch, scale,
helm uninstall/rollback…) are never executed — they create a pending approval
request that a human reviews (`GET /approvals`) and approves or denies
(`POST /approvals/{id}/approve|deny`). Approvals are single-use, expire in 10
minutes, and every transition is written to a structured audit log. Protected
namespaces (kube-system…) are refused outright. The one-line mechanism:
**an AI SRE that investigates freely but asks a human before it acts.**

## Audience & scene
Platform engineers, SREs, DevOps leads running multi-namespace clusters.
Scene: a terminal and a Grafana tab, incident channels, cloud bills, RBAC
reviews. They are allergic to hype and to tools that mutate clusters
unsupervised. They evaluate by reading docs and the safety model before
running anything.

## Surfaces & facts (uninventable claims — all verified true)
- Install today: `git clone https://github.com/kopilot-ai/kopilot && pip install -e .` (Python 3.11+). CLI: `kopilot serve|api|operator|ask|mcp`.
- Helm chart at `helm/kubedevaiops`; images published by CI to `ghcr.io/kopilot-ai/kopilot`.
- REST API with bearer auth; HMAC-verified webhooks; Prometheus metrics (`kubedevaiops_*`); task history; Slack bot; Kopf operator with AITask/AISkill/AIPolicy CRDs; K8s Warning-event auto-investigation; MCP server (stdio/SSE/streamable-HTTP).
- LLM providers: Ollama (default, self-hosted), OpenAI, Azure OpenAI, Anthropic, Gemini — one env var to switch.
- 130+ unit tests incl. adversarial safety-bypass cases; CI on every push.
- No customers, no testimonials, no benchmarks may be claimed. No pricing (free, open source).
- Honest limits that must stay stated: approval queue is in-memory/single-replica; the pattern gate is defense-in-depth, RBAC is the real boundary; conversation memory is not durable.

## Brand commitments
- Name: Kopilot (Python package `kubedevaiops` — the naming split is stated once in quickstart).
- Mark: geometric "K" in a rounded square, deep evergreen `#0e6e4f` (favicon shipped; keep).
- Voice: precise, honest, engineer-to-engineer; no hype, no emoji, no fabricated numbers.
- User-pinned aesthetic direction (their words win): **very modern, clean, LIGHT, prestigious** — explicitly not dark-theme, not austere-minimal ("designed for humans"), with story and appeal.

## Site jobs
- `/` (Persuade): visitor understands the mechanism in one viewport, believes the safety story, clones the repo / stars it.
- `/docs/*` (Read): accurate reference — quickstart, concepts, skills, API, configuration, deployment, security, cost-optimization, interoperability. Content is verified; keep it.
- `design-partner.html`: plain invitation to collaborate via GitHub issues.
