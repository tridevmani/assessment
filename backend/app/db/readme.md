# Practical Engineering Assessment: Vendor Issue & Ticket Portal

**Duration:** 5 Hours

**Stack:** React (TypeScript or JavaScript) + Tailwind CSS + FastAPI (Python) + SQLAlchemy/SQLModel + Alembic + PostgreSQL

**Submission Format:** Git Repository / Pull Request with incremental commits + 10-minute live code walkthrough

## ⚠️ Assessment Rules & Integrity Policy (Read Carefully)

1. **Hand-Coded Implementation Only:** All code must be written manually by you from scratch.

2. **Permitted Resources:** You may use Google Search, the official documentation links provided in Section 6, and Stack Overflow for syntax or debugging reference.

3. **Strictly Prohibited Tools:** **Do NOT use AI coding agents, LLM chat interfaces, or AI autocomplete tools** inside or outside your IDE (including GitHub Copilot, Cursor AI, Windsurf, Tabnine, Supermaven, ChatGPT, Claude, Gemini, etc.). Disable all AI extensions in your editor before starting.

4. **Mandatory Verification & Integrity Checks:**

   * **IDE Extension & Environment Check:** During the live walkthrough, you will share your screen and open your active IDE extensions list (`Ctrl+Shift+X` / `Cmd+Shift+X`) and local shell history to verify AI autocomplete plugins are disabled/uninstalled.

   * **Commit Progression & Diff Audit:** Repositories with a single massive commit, unnatural bulk paste timestamps, or generic boilerplate comments will fail review. Commit every 45–60 minutes as you build each layer.

   * **Custom Assessment Fingerprints (Mandatory):** To prevent using pre-built templates, you **must** implement these exact identifiers:

     * Every API response from FastAPI must include a custom HTTP response header: `X-Assessment-Client: Intern-Portal-v1`.

     * Your frontend `httpClient` must attach a custom request header: `X-Portal-Source: Web-Client` and compute a dynamic checksum header `X-Request-Timestamp` (current Unix epoch in seconds) on every request.

     * FastAPI middleware must reject any `/api/v1/tickets` request missing the `X-Portal-Source: Web-Client` header with `400 Bad Request` (`"ERR_MISSING_PORTAL_HEADER"`).

     * Use the exact error string `"ERR_TICKET_OWNERSHIP_VIOLATION"` inside the `detail` field when returning `403 Forbidden`, and `"ERR_INVALID_STATUS_TRANSITION"` when returning `400 Bad Request`.

   * **Live Code Defense & Modification:** Immediately after submission, you will complete a 10-minute live review where you must trace any line of your code and implement a live feature change on screen without external assistance. Inability to explain or modify your own code results in automatic disqualification.

## 1. Problem Statement

Build a full-stack **Vendor Issue & Ticket Portal** where internal users can authenticate, log operational issues, filter and search their own tickets, and transition ticket statuses. The system must enforce strict layered architecture on the backend, normalized relational integrity in PostgreSQL managed via ORM migrations, and a clean network layer with defensive UI state management on the frontend.

## 2. Database & ORM Requirements (PostgreSQL + Alembic)

Use an ORM (**SQLAlchemy** or **SQLModel**) paired with **Alembic** migrations to define and version-control the following normalized tables (3NF):

### Table 1: `users`

| Column | Type | Constraints | 
| ----- | ----- | ----- | 
| `id` | `UUID` or `SERIAL` | `PRIMARY KEY` | 
| `full_name` | `VARCHAR(100)` | `NOT NULL` | 
| `email` | `VARCHAR(150)` | `UNIQUE NOT NULL` | 
| `hashed_password` | `TEXT` | `NOT NULL` | 
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT NOW()` | 

### Table 2: `tickets`

| Column | Type | Constraints | 
| ----- | ----- | ----- | 
| `id` | `UUID` or `SERIAL` | `PRIMARY KEY` | 
| `ticket_code` | `VARCHAR(20)` | `UNIQUE NOT NULL` (Format: `TKT-YYYY-<4-digit-seq>`, e.g., `TKT-2026-0001`) | 
| `title` | `VARCHAR(120)` | `NOT NULL` | 
| `description` | `TEXT` | `NOT NULL` | 
| `status` | `VARCHAR(20)` | `NOT NULL DEFAULT 'OPEN'` (`OPEN`, `IN_PROGRESS`, `RESOLVED`) | 
| `priority` | `VARCHAR(10)` | `NOT NULL DEFAULT 'MEDIUM'` (`LOW`, `MEDIUM`, `HIGH`) | 
| `created_by` | `UUID` or `INT` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | 
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT NOW()` | 
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT NOW()` | 

### Mandatory Database Constraints & Seed Data

1. **Alembic Migrations:** Include the `alembic/` directory and `alembic.ini` so running `alembic upgrade head` creates all tables, foreign keys, and indexes cleanly.

2. **Composite Index:** Define a B-Tree index `idx_tickets_user_status` on `tickets(created_by, status)` inside your ORM model and migration.

3. **Seed Script (`seed.py`):** Pre-populate 2 distinct users (`alice@company.com` and `bob@company.com`) with hashed passwords and at least 3 tickets per user across different statuses and priorities.

## 3. Backend Requirements (FastAPI)

### Mandatory Folder Structure (Strict Separation of Concerns)

```
backend/
├── alembic/                 # Alembic migration versions & env.py
├── alembic.ini
├── app/
│   ├── main.py              # FastAPI init, CORS middleware, custom header middleware, routers
│   ├── core/
│   │   ├── config.py        # Load .env variables (DB_URL, JWT_SECRET, EXPIRE_MINS)
│   │   └── security.py      # Password hashing (bcrypt/passlib) & JWT encode/decode
│   ├── db/
│   │   ├── base.py          # Declarative base & model imports for Alembic
│   │   └── session.py       # SQLAlchemy engine & SessionLocal dependency
│   ├── models/              # SQLAlchemy / SQLModel ORM table definitions
│   ├── schemas/             # Pydantic request & response models (Enums, field validators)
│   ├── repositories/        # Pure ORM queries ONLY (no HTTPExceptions, no business rules)
│   ├── services/            # Business logic, ownership validation, status transition rules
│   └── routers/             # HTTP endpoints, dependency injection, response status codes
├── seed.py                  # Script to populate initial test users and tickets
├── .env.example             # Documented environment variables
└── requirements.txt

```

### Architectural Rules

* **Routers** must never execute ORM queries or access `db: Session` directly—pass `db` through to services/repositories.

* **Repositories** must never import `fastapi` or raise `HTTPException`.

* **Dependency Injection:** Use `Depends(get_db)` and `Depends(get_current_user)` for protected routes.

* **CORS & Custom Middleware:** Configure `CORSMiddleware` explicitly allowing the frontend origin (`http://localhost:5173` or `http://localhost:3000`), validate the incoming `X-Portal-Source` header, and attach `X-Assessment-Client: Intern-Portal-v1` on responses.

### API Endpoints Specification

#### 1. `POST /api/v1/auth/login`

* **Request Body:** `{ "email": "string", "password": "string" }`

* **Behavior:** Verify credentials against the `users` table.

* **Success (`200 OK`):** `{ "access_token": "<jwt>", "token_type": "bearer", "user": { "id": ..., "full_name": ..., "email": ... } }`

* **Failure (`401 Unauthorized`):** `{ "detail": "Invalid email or password" }`

#### 2. `GET /api/v1/tickets` *(Protected)*

* **Query Parameters:**

  * `status` (optional): Filter by `OPEN`, `IN_PROGRESS`, or `RESOLVED`.

  * `search` (optional): Case-insensitive partial match (`ILIKE`) against `title`, `description`, or `ticket_code`.

* **Behavior:** Join `tickets` with `users` (via ORM relationship or explicit join) to include the creator's name, returning **only** tickets where `created_by == current_user.id`, ordered by `created_at DESC`.

* **Success (`200 OK`):** `{ "items": [ ... ], "total": <int> }`

#### 3. `POST /api/v1/tickets` *(Protected)*

* **Request Body:** `{ "title": "string", "description": "string", "priority": "LOW | MEDIUM | HIGH" }`

* **Validation (`422 Unprocessable Entity`):**

  * `title`: Min length 5, max length 120, trimmed of leading/trailing whitespace.

  * `description`: Min length 10.

  * `priority`: Must match valid enum values.

* **Behavior:** Automatically generate a unique `ticket_code` (`TKT-<CURRENT_YEAR>-<4-DIGIT-NUMBER>`) inside the service layer before persisting.

* **Success (`201 Created`):** Returns the newly created ticket object.

#### 4. `PATCH /api/v1/tickets/{ticket_id}/status` *(Protected)*

* **Request Body:** `{ "status": "OPEN | IN_PROGRESS | RESOLVED" }`

* **Business Rules & Error Handling:**

  * If `ticket_id` does not exist -> Return **`404 Not Found`**.

  * If `ticket.created_by != current_user.id` -> Return **`403 Forbidden`** with `{ "detail": "ERR_TICKET_OWNERSHIP_VIOLATION: Not authorized to modify this ticket" }`.

  * If transitioning from `RESOLVED` directly back to `OPEN` -> Return **`400 Bad Request`** with `{ "detail": "ERR_INVALID_STATUS_TRANSITION: Resolved tickets cannot be reopened directly; move to IN_PROGRESS first" }`.

* **Success (`200 OK`):** Returns the updated ticket object with refreshed `updated_at`.

## 4. Frontend Requirements (React + Tailwind CSS)

### Mandatory Folder Structure

```
frontend/
├── src/
│   ├── network/             # Dedicated API network layer (HTTP client + endpoint services)
│   │   ├── httpClient.ts    # Base fetch/Axios instance, base URL, auth & custom headers, 401 handler
│   │   ├── authApi.ts       # Auth endpoint functions (login)
│   │   └── ticketsApi.ts    # Ticket endpoint functions (getTickets, createTicket, updateStatus)
│   ├── components/
│   │   ├── common/          # Reusable Modal, BottomSheet, Backdrop, Breadcrumbs
│   │   └── tickets/         # TicketCard/Row, TicketFilters, CreateTicketForm
│   ├── context/             # AuthContext (token persistence, login/logout methods)
│   ├── hooks/               # Custom hooks (e.g., useDebounce, useTickets)
│   ├── pages/               # LoginPage, TicketsDashboardPage
│   └── App.tsx              # Router configuration & ProtectedRoute wrapper
└── .env.example

```

### Architectural & Styling Rules

* **Dedicated Network Layer (`src/network/`):** Components and pages must **never** call `fetch()` or `axios` directly. All HTTP communication must go through `httpClient` and domain-specific API modules (`authApi`, `ticketsApi`) that centralize base URLs, JSON parsing, `Authorization: Bearer <token>` injection, the `X-Portal-Source: Web-Client` and `X-Request-Timestamp` headers, and standardized error extraction.

* **Styling with Tailwind CSS:** Style all components using **Tailwind CSS utility classes inline** (`className="..."`). Do not write custom `.css` files or inline `style={{ ... }}` objects unless dynamically calculating a value that Tailwind cannot express.

### Functional & UI Specifications

1. **Authentication & Routing:**

   * Store the JWT in `localStorage` (or cookie) via `AuthContext`.

   * `/login` route: Controlled form with email/password validation, inline API error banner on `401`, and disabled submit button while the request is in-flight.

   * `/tickets` route: Wrapped in a `<ProtectedRoute>` component. Unauthenticated access must immediately redirect to `/login`.

   * Global network interceptor: Any `401 Unauthorized` response caught in `httpClient` must clear stored auth state and redirect to `/login`.

2. **Dashboard Layout & Breadcrumbs:**

   * Render a `<Breadcrumbs/>` component at the top (`Dashboard / My Tickets` or `Dashboard / My Tickets / [Active Filter]`).

   * Display the logged-in user's name and a functional **Logout** button.

3. **Filtering & Debounced Search:**

   * Status filter dropdown (`All`, `Open`, `In Progress`, `Resolved`).

   * Search input utilizing a custom `useDebounce` hook (300ms–500ms delay) so keystrokes do not fire an API call on every character.

   * Changing either control triggers a fresh `ticketsApi.getTickets(...)` request with query parameters.

4. **UI Overlays (Modal / Bottom Sheet & Backdrop):**

   * Clicking **"+ New Ticket"** opens a form inside a `<Modal>` on desktop viewports (`>= 768px`, e.g., `hidden md:flex`) and a `<BottomSheet>` on mobile viewports (`< 768px`, e.g., `flex md:hidden`).

   * Must render a semi-transparent `<Backdrop/>` behind the overlay.

   * Clicking the backdrop or pressing the `Escape` key must close the overlay (unless a submission is currently in-flight).

5. **Defensive UI States (Mandatory):**

   * **Loading State:** Display a Tailwind-styled loading indicator or `animate-pulse` skeleton rows while `getTickets` is pending.

   * **Empty State:** When the API returns `0` tickets, display a clear message (e.g., *"No tickets match your current filters"*) instead of a blank container.

   * **Error State:** If the backend is unreachable or returns `500`, display an error alert with a **"Retry"** button.

   * **Double-Submit Prevention:** Disable the modal's "Submit" button (`disabled:opacity-50`) and show `"Creating..."` while `createTicket` is executing. On `201 Created`, close the modal and refresh the ticket list without requiring a full page reload.

   * **Inline Status Update:** Each ticket row/card must allow changing its status (`OPEN` -> `IN_PROGRESS` -> `RESOLVED`). Display the backend's `400` error message in a toast or banner if an invalid transition (`RESOLVED` -> `OPEN`) is attempted.

## 5. Submission & Verification Checklist

1. **Incremental Git Commits:**

   * Do not push a single monolithic commit at the end. Commit incrementally as you complete each layer:

     1. `chore(db): setup ORM models, Alembic migrations, and seed script`

     2. `feat(backend): implement auth, middleware headers, and layered ticket endpoints`

     3. `feat(frontend): setup network layer, routing, auth context, and ticket list`

     4. `feat(frontend): add modal/bottom-sheet creation flow and defensive UI states`

   * Ensure `.env`, `node_modules`, `__pycache__`, and `venv` are gitignored and **not** committed.

2. **Documentation (`README.md`):**

   * Include exact terminal commands to run `alembic upgrade head`, execute the seed script, start the FastAPI server, and start the React app, along with the test login credentials (`alice@company.com` / `bob@company.com`).

3. **Live Walkthrough & Modification Check:**

   * After submitting your repository link, be prepared for a 10-minute review where you will:

     * Show your IDE extensions tab to verify AI tools are disabled.

     * Demonstrate the application running locally and inspect the custom request/response headers in Browser DevTools.

     * Trace a single feature request end-to-end across your code (`React Component -> Frontend Network Layer -> FastAPI Router -> Service -> Repository -> ORM/PostgreSQL`).

     * Implement one small live modification requested by the reviewer.

## 6. Permitted Official Documentation Reference

You are encouraged to consult these official references while building your solution:

* **Frontend & Styling:**

  * React Official Docs (Hooks & State): <https://react.dev/reference/react>

  * React Router Docs (Protected Routes & Navigation): <https://reactrouter.com/>

  * Tailwind CSS Docs (Utility Classes & Responsive Breakpoints): <https://tailwindcss.com/docs>

  * MDN Web Docs (`fetch` API, Headers, `localStorage`): <https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API>

* **Backend & Security:**

  * FastAPI Docs (Dependencies, Middleware, CORS, Security/JWT): <https://fastapi.tiangolo.com/tutorial/>

  * Pydantic V2 Docs (Validators & Enums): <https://docs.pydantic.dev/latest/>

* **Database & Migrations:**

  * SQLAlchemy 2.0 Docs (ORM Models, Relationships, Indexes): <https://docs.sqlalchemy.org/en/20/orm/>

  * SQLModel Docs (Alternative ORM): <https://sqlmodel.tiangolo.com/>

  * Alembic Docs (Migration Tutorial & `autogenerate`): <https://alembic.sqlalchemy.org/en/latest/tutorial.html>

  * PostgreSQL Docs (`CREATE INDEX`, `ILIKE`, Constraints): <https://www.postgresql.org/docs/current/>





