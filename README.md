# NPX — Scenario Intelligence Studio for capacity planning

> **Live demo:** https://rishabh-npx-ai.vercel.app

![NPX studio](screenshots/npx-ai.png)

## About NPX

**Industry:** Nuclear / Energy consulting (Canada)

**What they do:** Nuclear Promise X (NPX) is a Canadian consultancy serving the nuclear-power industry — helping utilities and infrastructure operators with capacity planning, project execution, and operational improvement in a highly regulated, data-heavy environment.

## The case study

**Problem.** Scenario planning in regulated industries lives in spreadsheets. Analysts juggle inputs from public APIs (NRCan, StatsCan, IESO), enterprise systems (asset registries, SCADA exports), and internal Excel workbooks — then run multiple model variants by hand. The result is slow, hard to audit, and impossible to share with decision-makers without translation.

**Approach.** The demo treats scenario planning as a *goal-first* workflow. The analyst declares an objective ("Capacity Expansion Planning, Bruce 2035"), and the studio filters available data sources and models for compatibility with that objective. From there: a readiness checklist, data-source connection (4 classes — public APIs, enterprise systems, manual upload, platform datasets), model selection (3 tabs — internal, API connect, SDK upload), and a constraints & assumptions panel (policy, budget, outage schedules). Execution produces a results dashboard with an AI-generated narrative summary, plus PDF/PPT/CSV export.

**Outcome.** A decision-ready scenario tool that frames the analyst's work for the executive who has to read it. The narrative-interpretation step is the unique mechanic — the studio doesn't just compute results, it explains them.

## What I built

- Objective-first workflow (Define Objective → Readiness → Data → Model → Constraints → Run → Results)
- Compatibility logic that filters models and data sources against the declared objective
- Multi-source data-connect surface (4 input classes)
- Model selection across internal models, API-connected models, and SDK-uploaded models
- Constraints & assumptions panel (policy/budget/outage)
- Results dashboard with AI-generated narrative interpretation
- Export to PDF / PowerPoint / CSV

## Tech stack

- Vite + React 18
- Minimal dependency footprint (React + ReactDOM only)
- Deployed on Vercel

## Run locally

```bash
git clone https://github.com/rishabhqueens/npx-scenario-studio-demo.git
cd npx-scenario-studio-demo
npm install
npm run dev
```

## Build spec

The original Claude prompt / build spec is checked in as `npx_scenario_intelligence_studio_claude_prompt.md` — a 620-line spec covering all nine workflow steps, guardrails, and the demo scenario (Bruce nuclear station 2035 expansion).

## Screenshots

![Studio overview](screenshots/npx-ai.png)
![Scenario run](screenshots/nppx-ai%20scenario%20run.png)

---

Part of the [PM Reimagines](https://github.com/rishabhqueens/pm-reimagines) portfolio — a set of product-management case studies built as working demos.

> *This is an unaffiliated personal demo built to explore product ideas in NPX's space. It is not endorsed by, affiliated with, or representative of Nuclear Promise X. All brand names and trademarks belong to their respective owners.*
