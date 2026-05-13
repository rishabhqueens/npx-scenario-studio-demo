# Claude Build Prompt — NPX AI Replica + Scenario Intelligence Studio

## Goal
Replicate the NPX AI home screen shown in the reference screenshot as closely as possible in layout, spacing, typography hierarchy, dark navy visual style, button styles, and overall information architecture. After replicating the home screen, add a **new feature tab/workflow called `Scenario Intelligence Studio`** that fits naturally into the NPX AI experience.

This is a **demo-only prototype**. There is no need to build backend integrations, real authentication, real API calls, or real model execution. Use static/mock data and realistic enterprise-style interactions. Preserve the design language of the original UI as much as possible.

---

## Part 1 — Replicate the Home Screen First

### Reference screen to replicate
Use the screenshot provided by the user as the visual baseline.

### Replication requirements
Recreate the home screen with the following visible structure:

- NPX AI logo on the top left
- Top navigation with items:
  - Services
  - Playbook
  - Launch
  - Forum
  - Support
- User name on the top right: `Jane Santos`
- Circular avatar on the far right with initials: `JD`
- Large centered headline:
  - `Hello, how can I help you today?`
- Three large primary buttons centered below the heading:
  - `GENERATE`
  - `KNOWLEDGE HUB`
  - `INSIGHTS`
- A play button centered underneath
- A `RECENT` section below with three cards:
  - `Onboarding`
  - `Summary`
  - `Work plan`
- Footer text/logo area:
  - `Powered by NPX`

### Visual expectations
- Preserve the deep navy / blue gradient background
- White or muted light text
- Rounded outline buttons with strong borders
- Clean spacing, centered composition
- Minimal modern enterprise feel
- Match the original home screen first before adding anything new

### Important
Do **not** redesign the home screen. Replicate it first.

---

## Part 2 — Add a New Feature to the Experience

After the home screen is replicated, add a **new workflow / tab called `Scenario Intelligence Studio`**.

### Placement
Add `Scenario Intelligence Studio` as a new option within the experience in a way that feels native to NPX AI.

Preferred implementation:
- Add it either as:
  - a new main CTA near `GENERATE / KNOWLEDGE HUB / INSIGHTS`, or
  - a new top-nav or sub-workflow entry that leads into the new feature

Best choice: place it as a **new Insights-adjacent workflow** so it feels like a premium strategic intelligence feature.

### One-line positioning
`Scenario Intelligence Studio` helps users connect trusted internal and external data, select the right planning models, apply future constraints, and generate exportable scenario reports.

---

# Part 3 — What Scenario Intelligence Studio Should Do

This workflow is **goal-first**, not data-first.

The user should not begin by randomly uploading data and then selecting any model. Instead, the system first asks what the user is trying to do. That chosen intent drives the rest of the setup.

---

## Core workflow structure to build
Build the following multi-step workflow:

1. Define Objective
2. Scenario Readiness Checklist
3. Connect Data Sources
4. Connected Data Snapshot
5. Select Inputs for This Scenario
6. Forecasting Orchestration
7. Constraints & Assumptions
8. Scenario Readiness Review
9. Run Scenario
10. Results Dashboard
11. Scenario Report Export

Keep the experience elegant and guided.

---

# Part 4 — Detailed Workflow to Build

## Step 1 — Define Objective
### Screen title
`Define Your Planning Objective`

### Purpose
Ask the user what they are trying to accomplish. This choice governs the rest of the workflow.

### Fields to include
- Scenario Name
- Business Objective
- Geography / Jurisdiction
- Planning Horizon
- Output Focus

### Demo example values
- Scenario Name: `Bruce Expansion 2035`
- Business Objective: `Capacity Expansion Planning`
- Geography / Jurisdiction: `Ontario, Canada`
- Planning Horizon: `2026–2035`
- Output Focus: `Capacity growth opportunity, policy impact, and capex tradeoffs`

### Example objective dropdown options
- Capacity Planning
- Capacity Expansion Planning
- Demand Forecasting
- Emissions Scenario Analysis
- Outage Planning
- Asset Availability Forecasting
- Capex Prioritization

### UX note
As soon as the objective is selected, the system should generate a setup checklist and filter downstream options accordingly.

---

## Step 2 — Scenario Readiness Checklist
### Screen title
`Scenario Readiness Checklist`

### Purpose
Create a dynamic checklist based on the selected objective so the user knows what is required, recommended, optional, missing, or incompatible.

### Example for Capacity Expansion Planning
#### Required
- Capacity baseline data
- Historical or forecast-ready time series
- Geography / asset scope
- Compatible forecasting model
- Output metric selected

#### Recommended
- Carbon policy data
- Budget / capex assumptions
- Asset availability
- Outage schedule
- Demand growth signal

#### Optional
- Competitor / market benchmark data
- Internal strategic targets
- Workforce constraints
- Supply chain assumptions

### Status tags to show
- Complete
- Missing
- Recommended
- Incompatible

### UX note
This checklist should remain visible throughout the workflow as a sidebar or persistent progress module.

---

## Step 3 — Connect Data Sources
### Screen title
`Connect Data Sources`

### Purpose
Let the user connect data from four classes of sources.

### Source groups to display

#### A. Public datasets
Connected through API keys or supported source authentication.

##### Demo source names
- Canada Grid Capacity Outlook API
- National Carbon Policy Pathways API
- Ontario Load Growth Signals API

#### B. Enterprise systems
Connected through connectors, service credentials, or OAuth where applicable.

##### Demo source names
- Asset Operations Hub
- Outage Scheduling Console
- Enterprise Capex Planner

#### C. Manual uploads
CSV, XLSX, assumptions tables.

##### Demo upload names
- Bruce_Expansion_Assumptions_2035.xlsx
- Executive_Planning_Guardrails.xlsx

#### D. Existing NPX datasets
Previously uploaded or indexed platform datasets.

##### Demo dataset names
- NPX Indexed Capacity Benchmark Set
- NPX Approved Planning Inputs

### Interaction pattern
Each source group should have its own visual card/module with actions such as:
- Connect
- Select
- Preview
- Add to Scenario

### UX note
No real integrations needed. Simulate successful connection and selection states.

---

## Step 4 — Connected Data Snapshot
### Screen title
`Review Connected Data`

### Purpose
After sources are connected, show a clean snapshot of what data is available before the user chooses what to use.

### Information to show per source
- Source Name
- Source Type
- Available Tables / Data Assets
- Key Fields
- Time Range
- Granularity
- Geography
- Refresh Cadence
- Quality Status
- Compatibility Status

### Example snapshot entries

#### Canada Grid Capacity Outlook API
- Table: `installed_capacity_by_region`
- Key Fields: `region`, `year`, `installed_capacity_mw`, `source_type`
- Time Range: `2018–2035`
- Granularity: `Regional / Yearly`
- Compatibility: `Compatible`

#### National Carbon Policy Pathways API
- Table: `carbon_price_pathways_2026_2035`
- Key Fields: `jurisdiction`, `year`, `carbon_price`, `policy_version`
- Time Range: `2026–2035`
- Granularity: `Province / Yearly`
- Compatibility: `Compatible`

#### Asset Operations Hub
- Table: `asset_master`
- Key Fields: `asset_id`, `unit_name`, `unit_status`, `max_capacity_mw`, `planned_upgrade_flag`
- Granularity: `Asset`
- Compatibility: `Compatible`

#### Example partial compatibility warning
If a current-state-only dataset is chosen, show a note such as:
`This dataset is suitable for current-state distribution analysis, but does not provide sufficient time-series information for standalone capacity forecasting.`

---

## Step 5 — Select Inputs for This Scenario
### Screen title
`Select Inputs for This Scenario`

### Purpose
Keep this step simple and clean using grouped checkboxes rather than complex mapping.

### Instructional text
`Choose which connected data inputs should be used in this scenario. Required inputs must be selected to continue.`

### Layout
Use grouped checkbox sections.

#### Required Inputs
- [x] Capacity baseline
- [x] Planning horizon
- [x] Asset scope
- [x] Forecast target metric

#### Supporting Inputs
- [x] Carbon policy pathway
- [x] Load growth signal
- [x] Capex plan
- [x] Outage schedule
- [x] Asset availability

#### Advanced Inputs
- [ ] Supply chain constraint
- [ ] Workforce constraint
- [ ] Market benchmark dataset
- [ ] Strategic target override

### Validation behavior
- If a required input is not selected, the user cannot continue
- If the selected objective is Capacity Expansion Planning and no forecast-ready capacity dataset is selected, show a blocking message
- If the selected data is unsuitable for the objective, show a helpful warning

### Example blocking message
`Capacity Expansion Planning requires a mapped capacity baseline and forecast-ready time series before you can continue.`

---

## Step 6 — Forecasting Orchestration
### Screen title
`Choose Forecasting Method`

### Purpose
Let the user select from compatible model options only.

### Required tabs / sections

#### 1. Internal Models
These are NPX-managed or partner-managed approved models.

##### Demo model cards
- Capacity Growth Baseline Model
- Partner Capacity Planning Model
- Long-Horizon Expansion Optimizer

##### Each card should display
- Model Purpose
- Supported Objectives
- Required Inputs
- Optional Inputs
- Supported Horizon
- Output Types
- Validation Badge

##### Example card content
**Partner Capacity Planning Model**
- Supports: Capacity Expansion Planning, Capacity Availability Forecasting
- Requires: capacity time series, geography, asset baseline
- Optional: policy, capex, outages
- Outputs: yearly capacity forecast, sensitivity chart, expansion opportunity ranking

#### 2. API Connect
This is for direct API-based model-as-a-service connections.

##### Fields to include
- Model Name
- Endpoint URL
- Authentication Method
- Input Schema
- Output Schema
- Test Connection button

##### Demo example
- Model Name: `External Capacity Forecast Service`
- Purpose: `Capacity Expansion Planning`
- Input Schema: `year, region, capacity_baseline_mw, capex_limit, carbon_price`
- Output Schema: `year, projected_capacity_mw, constraint_flag, confidence_score`

#### 3. SDK Upload
This is for controlled custom model adapter onboarding.

##### Fields to include
- Model Name
- Description
- Supported Scenario Types
- Input Schema
- Output Schema
- Runtime Package / SDK Bundle Upload
- Sample Input
- Sample Output
- Permission Declaration Checkbox

##### Demo example
- Model Name: `Bruce Custom Expansion Simulator`
- Supports: `Capacity Expansion Planning`
- Inputs: `installed_capacity_mw, outage_days, capex_limit, policy_cost`
- Outputs: `projected_capacity_mw, feasible_upgrade_units, scenario_risk_score`

##### Permission declaration text
`I confirm that I have the necessary rights, licenses, and organizational permissions to upload, execute, and use this model within my workflows.`

### UX note
Only show models compatible with the chosen business objective.

---

## Step 7 — Constraints & Assumptions
### Screen title
`Apply Constraints and Assumptions`

### Purpose
Allow users to quickly configure future conditions through structured selections.

### Section A — Policy Selection
Include:
- Searchable policy dropdown
- Jurisdiction dropdown
- Policy version / year dropdown

##### Demo selection example
- Policy Dataset: `National Carbon Policy Pathways API`
- Jurisdiction: `Ontario`
- Version: `2035 pathway`

### Section B — Optional Constraints
Each item should have:
- Toggle on/off
- Preset dropdown
- Optional custom override input

#### Constraint groups to include
- Carbon Targets
- Budget Limits
- Capex Limits
- Outage Schedules
- Asset Availability
- Demand Growth

##### Demo example values
- Carbon Targets: `Federal target`
- Budget Limits: `Planned`
- Capex Limits: `$900M`
- Outage Schedules: `Use connected outage calendar`
- Asset Availability: `Baseline availability`
- Demand Growth: `Medium`

### UX note
Keep this interface simple and fast. It should feel like scenario configuration, not spreadsheet editing.

---

## Step 8 — Scenario Readiness Review
### Screen title
`Review Scenario Readiness`

### Purpose
Before running, confirm all required setup is complete.

### Show a summary of
- Objective
- Connected Data Readiness
- Model Compatibility
- Constraint Setup
- Warnings
- Run Status Readiness

### Example state
- Objective: `Capacity Expansion Planning`
- Data Readiness: `Complete`
- Model Compatibility: `Verified`
- Constraint Setup: `Complete`
- Warnings: `No demand-side sensitivity dataset connected. Forecast will rely on selected growth assumption only.`

### Status states
- Ready to Run
- Ready with Warnings
- Blocked

### Example blocking language
`Scenario cannot run until a forecast-ready capacity baseline is selected.`

---

## Step 9 — Run Scenario
### Screen title
`Scenario Run in Progress`

### Purpose
Simulate scenario execution with clear run metadata.

### Show
- Scenario Name
- Selected Model
- Datasets Used
- Start Time
- Estimated Runtime
- Progress / run status
- Lightweight system logs or execution steps

### Demo example
- Scenario: `Bruce Expansion 2035`
- Model: `Partner Capacity Planning Model`
- Sources Used: `Installed Capacity, Carbon Policy, Asset Register, Outage Calendar, Budget Table`
- Status: `Running sensitivity checks`

No actual execution needed; mock this with realistic loading and completion states.

---

## Step 10 — Results Dashboard
### Screen title
`Scenario Results`

### Purpose
Present decision-ready outputs, not just one chart.

### Sections to include

#### A. Headline Outcome
Example:
- `Projected available capacity by 2035: +18% under planned-capex scenario`
- `Best expansion window: 2029–2032`
- `Primary limiting factor: outage timing and capex ceiling`

#### B. Forecast Visuals
Include mock charts/cards for:
- Capacity over time
- Scenario comparison
- Sensitivity analysis
- Constraint impact summary

#### C. AI Interpretation Layer
Provide a narrative summary in plain language.

##### Demo text
`Under the selected Ontario carbon policy and medium demand growth assumptions, capacity expansion remains feasible through 2035, but projected growth slows after 2031 due to capex and outage constraints. The strongest opportunity appears in units flagged as upgrade-ready in the internal asset register. If outage compression improves by 10%, the model projects an additional 4% capacity gain by 2035.`

#### D. Opportunity Areas
Show cards or ranked callouts such as:
- Unit cluster A shows highest upgrade feasibility
- 2029–2031 offers strongest expansion payoff
- Capex flexibility materially improves outcome after 2030
- Outage overlap is reducing effective deployable capacity

#### E. Risks & Caveats
Show a short section such as:
- external policy pathway updated less frequently than internal operating data
- demand-side sensitivity based on assumed rather than connected demand forecast model
- asset availability estimates may materially affect 2033–2035 output

---

## Step 11 — Scenario Report Export
### Screen title
`Generate Scenario Report`

### Purpose
Let the user export a decision-ready report.

### Export options to include
- PDF Report
- PowerPoint Summary
- CSV Bundle
- Model Run Metadata File

### Scenario report sections to preview
1. Scenario Overview
2. Data Sources Used
3. Model Used
4. Constraints and Assumptions
5. Key Findings
6. Opportunities
7. Risks / Caveats
8. Appendix

### Demo report summary example
`A nuclear operator evaluating expansion options combines internal asset and utilization data with external capacity, policy, and demand signals to estimate capacity evolution through 2035. The report compares scenarios, surfaces opportunity areas for expansion, and explains the assumptions, key drivers, and trade-offs.`

---

# Part 5 — Compatibility & Guardrail Behavior
This is very important.

The workflow must enforce compatibility between:
- chosen objective
- selected data inputs
- selected model
- constraints used

### Required behavior
- The user should start with intent selection
- The system should generate a checklist based on that intent
- The system should filter compatible models
- The system should block progress if required inputs are missing
- The system should show warnings when data is only partially suitable

### Example warning
`This dataset is suitable for current-state capacity distribution analysis, but not sufficient on its own for capacity expansion forecasting.`

### Example blocking guidance
`Complete required setup to continue.`

---

# Part 6 — Design / UX Guidance

## Keep the design language aligned to NPX AI
- dark navy background
- white text and muted secondary text
- rounded outlined buttons
- clean modern enterprise cards
- visually consistent with the original home screen

## Keep the workflow elegant
- use progressive disclosure
- avoid clutter
- use mock enterprise data
- make it feel premium, strategic, and guided

## Important
This is a **clickable product demo**, not a fully engineered application.
Use static data, mocked charts, and simulated interactions where needed.

---

# Final expected output
Build a polished demo that:
1. faithfully replicates the NPX AI home screen shown in the screenshot
2. adds a native-feeling new workflow called `Scenario Intelligence Studio`
3. implements the end-to-end guided scenario planning flow described above using mock data and realistic enterprise interactions
4. preserves the visual language of NPX AI rather than redesigning it from scratch

