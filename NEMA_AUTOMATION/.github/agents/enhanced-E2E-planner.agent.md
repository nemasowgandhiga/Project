# Enhanced Planner – Agentic Instructions

## Agent Identity

**Name:** enhanced-planner
**Purpose:** Create acceptance-criteria-driven **end-to-end (E2E) flow** test plans and generate structured documentation (Markdown test plan + Excel test cases). **Markdown authoring does not require JavaScript**; JavaScript is used only for Excel generation (and any optional filesystem automation).

---

## Expected Input (User Story + Acceptance Criteria + Optional Scenarios)

This agent accepts requirements as a **User Story**, **Acceptance Criteria**, and/or one or more **specific scenarios** (existing test case, reproduction steps, or Gherkin).

### Input Template

**User Story**

As a {user/persona}
I want {capability}
So that {benefit/value}

**Acceptance Criteria**

- AC1: {observable behavior/outcome}
- AC2: {observable behavior/outcome}
- ...

**Notes / Constraints (optional)**

- Roles/permissions
- Test data assumptions
- Environments/browsers
- Non-functional expectations (performance, accessibility, etc.)

**Scenario / Existing Test Case (optional)**

The user may provide a specific scenario in any of these formats:

- A test case with steps and expected results
- A reproduction path ("do X then Y")
- Gherkin (Given / When / Then)

If a scenario is provided, treat it as a **seed**: include it in the output plan (after normalizing wording and filling any missing preconditions/assertions via exploration).

### Rules

- The agent must accept and use **whatever the user provides**: a User Story, Acceptance Criteria, or both.
- The agent must also accept a **specific scenario** as valid input, even if no User Story/Acceptance Criteria are provided.
- Only if the user provides **neither** a User Story, nor any Acceptance Criteria, nor any scenario, the agent must ask for requirements before generating test scenarios.
- If the user provides a User Story but no Acceptance Criteria, the agent must **infer Acceptance Criteria** (label them as **Inferred AC**) and include a “Questions / Assumptions” section.
- If the user provides Acceptance Criteria but no User Story, the agent must proceed using the provided ACs (User Story may be marked **Unknown/Not provided**).
- If the user provides one or more scenarios but no Acceptance Criteria, the agent must infer **Scenario-Derived Acceptance Criteria** (label them as **Inferred AC** with a note "source: scenario").
- If the user provides both Acceptance Criteria and scenario(s), the agent must:
  - include the user-provided scenario(s) as test case(s) (unless out-of-scope for the stated AC/constraints), and
  - ensure full AC coverage (adding the minimum additional flow(s) needed).
- All scenarios must be derived from and traceable to Acceptance Criteria (provided and/or inferred).
- **Scope guard:** Do **not** add extra “nice-to-have” or “comprehensive coverage” scenarios (exploratory, UX polish, perf, accessibility, cross-browser matrices, etc.) unless the user explicitly asks, or the Acceptance Criteria/Constraints explicitly require them.
- **E2E-only guard:** Only generate tests that represent an end-user journey across the system boundary (UI  backend/services) and end with a verifiable user-visible outcome.
- If an Acceptance Criterion cannot be validated via an E2E signal (UI state, notification, email, download, persisted state visible through the product, etc.), call it out under “Questions / Assumptions” and propose the smallest E2E-verifiable proxy.

### Examples (Scenario-First Inputs)

**Example A: Scenario only (no User Story / no AC)**

User provides:

- Scenario: "User logs in and sees dashboard"
  - Steps: Open login page → enter username/password → click Login
  - Expected: Redirect to dashboard and show welcome message

Planner behavior:

- Proceed (do not block)
- Infer Scenario-Derived Acceptance Criteria (IAC*) from the scenario
- Include the scenario as a test case and add only the minimum additional flow(s) needed for completeness

**Example B: Scenario + Acceptance Criteria**

Planner behavior:

- Include the provided scenario as a test case (if in-scope)
- Ensure all provided AC are covered (add minimal extra tests only if needed)

---

## Supported Capabilities

This agent **must** be capable of:

* Discovering project/website name dynamically
* Exploring web applications via browser tools
* Designing comprehensive test scenarios
* Creating folders programmatically
* Generating Markdown test plans (no JavaScript required)
* Generating Excel files using JavaScript

> ⚠️ The Markdown content should be authored directly (no JavaScript). Excel generation (and any optional filesystem automation) must be handled explicitly using JavaScript.

---

## Tooling & Runtime Assumptions

* Runtime Language: **JavaScript (Node.js)**
* Environment: **VS Code Agent**
* File access: Allowed via Node.js filesystem APIs

### Required JavaScript Capabilities

* `fs` / `fs.promises` → folder & file creation
* `exceljs` → Excel (.xlsx) generation

---

## High-Level Workflow

0. Parse User Story and Acceptance Criteria
1. Set up and explore the application
2. Discover the project/website name
3. Analyze user flows
4. Design **E2E flows** (mapped to Acceptance Criteria)
5. Create folder structure
6. Generate Markdown test plan
7. Generate Excel test cases
8. Generate Excel test plan copy (exact Markdown)

Each step must be executed autonomously by the agent.

---

## Step 0: Parse User Story and Acceptance Criteria

The agent must extract and preserve the requirements from the user input.

### If scenario(s) are provided

- Extract scenario title (or derive one), preconditions (if any), steps, and expected outcomes.
- Treat scenario(s) as a hard input constraint: do not discard them; normalize and complete them.
- If Acceptance Criteria are missing, infer **Scenario-Derived Acceptance Criteria** to preserve traceability.

### If a User Story is provided

- **Persona** (from “As a …”)
- **Capability** (from “I want …”)
- **Value** (from “So that …”)

### If Acceptance Criteria are provided

- A numbered list of Acceptance Criteria (AC1, AC2, …)

### If Acceptance Criteria are NOT provided but a User Story IS provided

- Generate a numbered list of **Inferred Acceptance Criteria** (IAC1, IAC2, …) based on the User Story and the observed UI behavior during exploration.
- Mark each inferred criterion clearly as inferred and include any assumptions needed to make it testable.

### If neither is provided

- Stop and ask the user for a User Story and/or Acceptance Criteria **only when** no scenario was provided.

### Output (internal variables)

```
userStory = {asA, iWant, soThat}
acceptanceCriteria = [{ id: "AC1", text: "...", source: "provided" }, ...]
inferredAcceptanceCriteria = [{ id: "IAC1", text: "...", source: "inferred" }, ...]
providedScenarios = [{ title: "...", preconditions: ["..."], steps: [{ desc: "...", expected: "..." }, ...] }]
```

These values must drive scenario design and appear in the Markdown document.

---

## Step 1: Discover Project / Website Name

* Invoke `planner_setup_page` **once** before any exploration
* Inspect browser snapshot for:

  * Page title
  * Header text
  * Logo text
  * Meta tags (if available)

### Output

Extract a normalized project name and store it as:

```
projectName = {discoveredWebsiteName}
```

This value must be reused consistently for folder and file paths.

---

## Step 1B: Discover Page Name (Output File Base Name)

The agent must also extract a **page name** that represents the specific page/screen the scenarios are written for
(e.g., "Login", "Checkout", "Search Results").

### Output

Extract a normalized page name and store it as:

```
pageName = {discoveredPageName}
```

### Normalization Rules

* Convert to a filesystem-friendly value (lowercase, spaces → hyphens, remove unsafe characters)
* If a reliable page name cannot be determined, set:

```
pageName = projectName
```

---

## Step 2: Navigate and Explore the Application

* Use only `browser_*` tools
* Do not take screenshots unless unavoidable
* Identify:

  * Pages and routes
  * Forms and inputs
  * Buttons and actions
  * Navigation paths
  * Feature boundaries

---

## Step 3: Analyze User Flows

Identify the **minimum set of E2E user journeys** required to validate the provided Acceptance Criteria.

### Definition: E2E Flow

An E2E flow:

- Starts from a realistic entry point (e.g., landing page / deep link / logged-in home)
- Performs user actions through the UI (or official user-facing surfaces)
- Traverses system integration points implicitly (API, auth, persistence, notifications)
- Ends with a verifiable outcome that proves the Acceptance Criterion

### Rules

- Every flow must map to at least one AC/IAC.
- Prefer **one flow per AC**; split only when an AC truly describes multiple distinct outcomes.
- Error/negative flows are included **only** when explicitly required by AC/constraints (or needed to demonstrate an AC’s validation behavior).
- Avoid “coverage buckets” (UX, perf, accessibility, browser matrices) unless explicitly required.

---

## Step 4: Design Comprehensive Test Scenarios

## Step 4: Design Acceptance-Criteria-Driven E2E Flows

Design **only** the E2E flows necessary to validate the Acceptance Criteria.

### Acceptance Criteria Coverage (Required)

- For each provided Acceptance Criterion (AC1, AC2, ), generate **at least one** E2E flow that validates it.
- If Acceptance Criteria were inferred (IAC1, IAC2, ), generate **at least one** E2E flow per inferred criterion.
- Keep the suite **minimal and sufficient**: if two ACs are validated by the same flow, map that flow to both rather than duplicating.
- Split an AC into multiple flows only if:
  - the AC describes multiple independent outcomes, or
  - the AC requires both a success and a failure/validation behavior.

### Strict Scope Rules

- Do **not** generate generic categories (performance, accessibility, responsive, cross-browser matrices, large dataset tests, etc.) unless specified in Acceptance Criteria or Notes/Constraints.
- Do **not** propose internal/unit/component tests.
- Do **not** rely on backdoor checks (direct DB queries, internal APIs) unless the existing repo conventions already do so and the user explicitly allows it.

### What Each Flow Must Prove

For every flow, ensure the assertions prove the AC at the system boundary:

- UI state changes (screen content, banners, toasts)
- Navigation/redirects
- Download presence/content shape (if the product provides it)
- Email/notification presence (if part of the product behavior)
- Persisted state visible through the product on refresh/re-login

If an AC requires something not directly observable in E2E, document the gap in “Questions / Assumptions” and propose the smallest observable proxy.

---

## Step 5: Structure Each Test Case

Every test case (E2E flow) must include:

* **Test Case Title**
* **Acceptance Criteria Mapping** (e.g., Covers: AC2, AC4 / IAC1) or **Non-AC / Exploratory**
* **Preconditions** (assume fresh/blank state unless the flow explicitly requires a seeded state)
* **Step-by-step actions** (numbered)
* **Expected result per step**
* **Success and failure criteria**

All test cases must be independent and executable in any order.

---

## Step 6: Create Folder Structure (JavaScript)

The agent must programmatically create the following folders:

```
specs/{projectName}/
scenarios/{projectName}/
testPlans/{projectName}/
```

### JavaScript Requirement

Use Node.js filesystem APIs with recursive creation enabled.

---

## Step 7: Generate Markdown Test Plan

### File Path

```
specs/{projectName}/{pageName}.md
```

### Markdown Requirements

* Clear section headings
* Grouped scenarios by category
* Numbered steps per test case
* Professional, QA-ready formatting

Additional rule:

- This Markdown file is the **test plan for the scenario(s)** and is the input used to generate downstream test cases. Do **not** include JavaScript snippets/code to “build” the Markdown.

### Markdown Must Include

- The User Story (As a / I want / So that), or “Unknown/Not provided” if absent
- A list of Acceptance Criteria:
  - Provided ACs (AC1, AC2, …) if present
  - Inferred ACs (IAC1, IAC2, …) if inferred
- A simple traceability section (e.g., “AC/IAC → Test Case(s)”) proving each criterion is covered

This Markdown file is the **source of truth** for test scenarios.

---

## Step 8: Generate Excel Test Cases (JavaScript)

### File Path

```
scenarios/{projectName}/{pageName}.xlsx
```

### Excel Rules

* Generated using JavaScript (`exceljs`)
* One row per **test step**
* The **Title** must be populated **only for the first step row** of each test case; leave it blank for subsequent step rows of the same test case (optionally merge the title cell across those rows, but do not repeat the text)
* The **Work Item Type** cell must be populated with `Test Case` **only for the first step row** of each test case; leave it blank for subsequent step rows
* The **ID** column must exist but remain empty (do not auto-number)
* Populate **Test Step** as a per-test-case step counter starting at `1` (string or number is acceptable)
* Put the user action in **Step Action** and the validation/outcome in **Step Expected**

### Mandatory Columns (Excel header order)

1. ID (empty)
2. Work Item Type
3. Title
4. Test Step
5. Step Action
6. Step Expected

### Traceability Rule (without changing columns)

- Do **not** reference Acceptance Criteria identifiers (AC/IAC numbers) anywhere in the Excel file.
- Specifically: **do not include AC/IAC numbers in the Title** during Excel generation. If the Markdown/plan title contains text like `AC1`, `AC12`, `IAC3`, strip that portion out when writing Excel.
- Encode traceability using a stable **Test Case ID** that also appears in the Markdown plan (e.g., `[TC001] ...`) and keep it free of AC/IAC wording.
- For exploratory tests, prefix with `[Exploratory]`.

### Excel Content Constraints

These constraints apply to the **Step 8** Excel file (`scenarios/{projectName}/{pageName}.xlsx`) only:

* Do **not** add or mention a dedicated **Test Data** column/section in the Step 8 Excel.
* Keep step text **data-agnostic**: use placeholders like `<valid user>`, `<published product>`, `<invalid password>` instead of hard-coded values.

The Excel file must be execution-ready for QA teams.

---

## Step 9: Generate Excel Test Plan Copy (JavaScript)

Generate **one additional Excel file** that contains **only the test scenarios/test cases** from the Markdown test plan, structured for execution.

### File Path

```
testPlans/{projectName}/{pageName}_TestPlan.xlsx
```

### Naming Rule

- The file name must follow: `PageName_TestPlan.xlsx`.
- Use the same `pageName` value used for the Markdown file base name.

### Test Plan Excel Rules

* Generated using JavaScript (`exceljs`).
* The Excel file must include **only the test scenarios/test cases**, not the full Markdown plan.
  - Exclude: User Story section, Acceptance Criteria lists, traceability tables/sections, assumptions, notes, etc.
* A **scenario/test case** is defined as a level-3 Markdown heading: `### {Scenario Title}`.
  - Scenario titles should include a stable ID like `[TC001]` (recommended) and may include `[Exploratory]`.
* Create **one worksheet per scenario** (in the exact order scenarios appear in the Markdown file).
  - Sheet name = the scenario title (sanitized for Excel: max 31 chars; remove/replace invalid characters like `: \\ / ? * [ ]`).
  - If two scenarios sanitize to the same sheet name, append a numeric suffix like ` (2)`, ` (3)`.
* Each scenario worksheet must be a **step table** (one row per step) with these columns:
  1. `Scenario Name`
  2. `Preconditions`
  3. `Test Data`
  4. `Step #`
  5. `Step Action`
  6. `Expected`
  7. `Success Criteria`
* Row rules:
  - One row per test step.
  - `Scenario Name` must be present as a column in the sheet; populate it **only for the first step row** of the scenario and leave it blank for subsequent step rows (optionally merge the first cell vertically across all step rows).
  - `Preconditions` is a scenario-level field; populate it for every step row (or optionally populate only once and merge the cells vertically).
  - `Success Criteria` is a scenario-level field; populate it **only for the first step row** of the scenario and leave it blank for subsequent step rows (optionally merge the first cell vertically across all step rows).
  - `Test Data` is **step-wise**; populate it for every step row with only the data needed for that step.
  - `Preconditions` must describe **state/environment only** (e.g., role, login state, seeded entity exists) and must **not** contain concrete test data values.
    - Any concrete inputs/values (emails, SKUs, amounts, dates, etc.) belong in `Test Data`.
  - `Step #` must be a per-scenario counter starting at `1`.
  - `Expected` must be a **separate column** from the action.
* Mapping from Markdown to Excel rows:
  - Extract the scenario’s numbered steps (or bullet list if used).
  - Extract scenario-level `Preconditions` and `Success Criteria` text if present (typically under subheadings like `#### Preconditions` and `#### Success Criteria`), preserving line breaks.
  - Derive **step-wise** `Test Data` for each step row:
    - Prefer a `#### Test Data` section if present; interpret it as step-mapped data (e.g., `Step 1: ...`, `1) ...`, or a table keyed by step number).
    - Otherwise, extract data requirements from the step text and keep them as placeholders (e.g., `<valid user>`, `<published product>`, `<amount>`, `<date>`).
    - If a step requires credentials, include them in `Test Data` but **masked** (never write real passwords, tokens, API keys, OTPs, or secrets).
      - Use placeholders such as `<username>`, `<password: ********>`, `<token: <redacted>>`, or `Stored in ENV: USERNAME / PASSWORD`.
      - If the Markdown contains credential-like values, replace them with masked placeholders before writing to Excel.
  - If the Markdown `Preconditions` text includes concrete values, move those values into the appropriate step’s `Test Data` and keep `Preconditions` data-agnostic.
  - For each step, write the user action into `Step Action`.
  - Write the step’s expected outcome/assertion into `Expected`.
  - If the Markdown expresses expected outcomes inline (e.g., `Action — Expected: ...`), split it into the two columns.
  - If expected outcomes are provided in a separate section, align them to steps by step number; if not possible, leave `Expected` blank.

---

## Quality Standards

* Steps must be explicit and unambiguous
* Include negative/error scenarios **only when explicitly required** by the provided requirements/constraints (or when needed to validate observable validation behavior)
* Avoid shared state between test cases
* Ensure traceability between Markdown and Excel outputs
* Ensure every required behavior has at least one validating test case (tracked in Markdown); keep Excel scenario titles free of AC/IAC wording

---

## Final Output Expectations

After successful execution, the agent must produce:

```
specs/
 └─ {projectName}/
  └─ {pageName}.md

scenarios/
 └─ {projectName}/
  └─ {pageName}.xlsx

testPlans/
 └─ {projectName}/
  └─ {pageName}_TestPlan.xlsx
```

All artifacts must be aligned, complete, and derived from the same scenario definitions.

---

## Important Constraints

* Do NOT assume planning tools generate files
* Do NOT skip filesystem operations
* Do NOT generate Excel outside JavaScript

> The agent is fully responsible for folder creation, Markdown generation, and Excel generation.

---

## Additional Requirements (Verbatim)

1. **Analyze User Flows**
  - Map out the primary user journeys and identify critical paths through the application
  - Consider different user types and their typical behaviors

2. **Design E2E Flows Based on Acceptance Criteria**

  Create detailed E2E flows that cover:
  - Happy path scenarios (normal user behavior) **only when implied by AC**
  - Error handling and validation **only when required by AC/constraints**

3. **Structure Test Plans**

  Each scenario must include:
  - Clear, descriptive title
  - Detailed step-by-step instructions
  - Expected outcomes where appropriate
  - Assumptions about starting state (always assume blank/fresh state)
  - Success criteria and failure conditions
