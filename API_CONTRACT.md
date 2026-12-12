# DevTask Frontend-to-Backend API Contract

> **Status:** Frontend is currently running against a `localStorage`-backed mock implementation in [`src/services/taskService.js`](src/services/taskService.js). No backend server or database has been implemented yet. This document defines the contract Codex should implement under `server/`.

## Conventions

- **Base URL:** `/api` (configurable in the frontend via `VITE_API_BASE_URL`, defaulting to `/api`)
- **Content-Type:** `application/json`
- **Timestamps:** ISO 8601 UTC strings (e.g. `2026-12-12T10:30:00.000Z`)
- **Due Dates:** `YYYY-MM-DD` string or `null`

## Enums

| Field      | Allowed Values                             | UI Labels                         |
| ---------- | ------------------------------------------ | --------------------------------- |
| `status`   | `"todo"` \| `"in_progress"` \| `"completed"` | `To Do` \| `In Progress` \| `Completed` |
| `priority` | `"low"` \| `"medium"` \| `"high"`          | `Low` \| `Medium` \| `High`       |

## Task DTO

```json
{
  "id": "tsk_01",
  "title": "Design responsive sidebar layout",
  "description": "Implement collapsible desktop sidebar and mobile drawer navigation.",
  "status": "in_progress",
  "priority": "high",
  "project": "Core Platform",
  "dueDate": "2026-12-18",
  "tags": ["frontend", "ui"],
  "assignee": "James",
  "createdAt": "2026-12-10T09:00:00.000Z",
  "updatedAt": "2026-12-12T08:15:00.000Z"
}
```

## Error Envelope

All non-2xx responses should return a consistent JSON error body:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Task title is required.",
    "details": {
      "title": "Must be between 1 and 120 characters."
    }
  }
}
```

Common HTTP status codes expected by the frontend:
- `400 Bad Request` — Invalid query params or validation failure
- `404 Not Found` — Task ID does not exist
- `500 Internal Server Error` — Unexpected server/database error

---

## Endpoints

### 1. List Tasks

`GET /api/tasks`

Optional query parameters (frontend currently supports client-side filtering/sorting too, so server support can be added incrementally):

- `search` (`string`) — Case-insensitive match against `title`, `description`, `project`, or `tags`
- `status` (`"todo" | "in_progress" | "completed"`)
- `priority` (`"low" | "medium" | "high"`)
- `project` (`string`)
- `sortBy` (`"updatedAt" | "createdAt" | "dueDate" | "priority" | "title"`)
- `sortOrder` (`"asc" | "desc"`)

**Response `200 OK`:**

```json
{
  "tasks": [
    {
      "id": "tsk_01",
      "title": "Design responsive sidebar layout",
      "description": "Implement collapsible desktop sidebar and mobile drawer navigation.",
      "status": "in_progress",
      "priority": "high",
      "project": "Core Platform",
      "dueDate": "2026-12-18",
      "tags": ["frontend", "ui"],
      "assignee": "James",
      "createdAt": "2026-12-10T09:00:00.000Z",
      "updatedAt": "2026-12-12T08:15:00.000Z"
    }
  ],
  "total": 1
}
```

### 2. Get Single Task

`GET /api/tasks/:id`

**Response `200 OK`:**

```json
{
  "task": { "...": "Task DTO" }
}
```

### 3. Create Task

`POST /api/tasks`

**Request Body:**

```json
{
  "title": "Implement Express task routes",
  "description": "Add CRUD endpoints and input validation.",
  "status": "todo",
  "priority": "high",
  "project": "API & Backend",
  "dueDate": "2026-12-20",
  "tags": ["backend", "api"],
  "assignee": "James"
}
```

- Required: `title` (non-empty trimmed string, max 120 chars)
- Defaults if omitted: `description: ""`, `status: "todo"`, `priority: "medium"`, `project: "General"`, `dueDate: null`, `tags: []`, `assignee: "James"`

**Response `201 Created`:**

```json
{
  "task": { "...": "Created Task DTO with generated id, createdAt, updatedAt" }
}
```

### 4. Update Task (Partial or Full)

`PATCH /api/tasks/:id`

**Request Body (any subset of editable fields):**

```json
{
  "status": "completed",
  "priority": "medium"
}
```

**Response `200 OK`:**

```json
{
  "task": { "...": "Updated Task DTO with refreshed updatedAt" }
}
```

### 5. Delete Task

`DELETE /api/tasks/:id`

**Response `200 OK`:**

```json
{
  "deleted": true,
  "id": "tsk_01"
}
```

*(Alternatively, `204 No Content` is easy to adapt in `taskService.js`.)*

---

## Frontend Integration Notes for Codex

1. All task state and persistence flows through [`src/services/taskService.js`](src/services/taskService.js).
2. React components and [`src/hooks/useTasks.js`](src/hooks/useTasks.js) consume only the `taskService` methods (`listTasks`, `createTask`, `updateTask`, `deleteTask`) and standard `Error` objects.
3. To connect the real backend:
   - Implement the endpoints above in `server/`.
   - Configure a Vite dev proxy in [`vite.config.js`](vite.config.js) (`server.proxy['/api']`) or set `VITE_API_BASE_URL`.
   - Swap the mock adapter inside [`src/services/taskService.js`](src/services/taskService.js) with `fetch` calls matching this contract.
