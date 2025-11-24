# Not Another TodoList ™ - Backend (Express + SQLite)

## Overview

This is the backend of the **Not Another TodoList** application, implemented with:

* **Express** - HTTP server framework
* **SQLite** - Lightweight database
* **Zod** - Validation for incoming task data
* **CORS** - Allow frontend apps to access the API

The backend exposes a REST API for managing tasks, which can be consumed by either the React frontend or an Electron desktop app.

---

## Folder Structure

```
backend/
├── db.js           # SQLite database setup
├── index.js        # Express server entry point
├── package.json
├── package-lock.json
├── routes/
│   └── tasks.js    # Tasks CRUD routes
├── tasks.db        # SQLite database file
└── test.http       # Optional HTTP requests for testing
```

---

## Installation

```bash
cd backend
npm install       # Install dependencies
```

---

## Running the Server

```bash
npm run dev       # Start backend server
```

By default, the server runs on:

```
http://localhost:3000
```

---

## API Endpoints

Base path: `/tasks`

### GET `/tasks`

* Fetch all tasks.
* Response: `200 OK`

```json
[
  { "id": 1, "label": "Example task", "done": false }
]
```

### GET `/tasks/:id`

* Fetch a single task by ID.
* Response: `200 OK` or `404 Not Found`

### POST `/tasks`

* Create a new task.
* Body (JSON):

```json
{
  "label": "New Task",
  "done": false        // optional, defaults to false
}
```

* Response: `201 Created` with the created task object
* Validation: `label` must be a non-empty string

### PUT `/tasks/:id`

* Update an existing task.
* Body (JSON):

```json
{
  "label": "Updated Label",
  "done": true
}
```

* Response: `200 OK` or `404 Not Found`
* Validation: extra fields are rejected

### DELETE `/tasks/:id`

* Delete a task by ID.
* Response: `204 No Content` or `404 Not Found`

---

## Database

* File: `tasks.db`
* Table: `tasks`
* Schema:

  * `id` INTEGER PRIMARY KEY AUTOINCREMENT
  * `label` TEXT
  * `done` INTEGER (0 = false, 1 = true)

Initialization is handled in `db.js`. The table is created if it does not exist.

---

## Notes

* Zod validation ensures incoming requests are correctly formatted.
* Error responses are standardized JSON objects:

```json
{ "error": "Error message" }
```

* Can be used standalone with React frontend or Electron desktop app.
* Tested on Node.js 22.x.
