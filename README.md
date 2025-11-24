# Not Another TodoList ™

## Description

Simple Todo List application with light/dark theme support and animated task list.

* Backend: **Express + SQLite + Zod validation**
* Frontend: **React + TypeScript**
* Desktop: **Electron + SQLite**

Supports running as a web app (React + Express) or a desktop app (Electron).
**Note:** Electron desktop build has been tested only on a Mac with Apple Silicon (CM4).

## Project Structure

```
NotAnotherTodoList/
├── backend
│   ├── db.js
│   ├── index.js
│   ├── package-lock.json
│   ├── package.json
│   ├── routes
│   │   └── tasks.js
│   ├── tasks.db
│   └── test.http
├── electron
│   ├── db.js
│   ├── main.js
│   └── preload.js
├── frontend
│   ├── biome.json
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── public
│   │   └── vite.svg
│   ├── src
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── assets
│   │   ├── components
│   │   │   ├── Stats
│   │   │   │   ├── Stats.css
│   │   │   │   └── Stats.tsx
│   │   │   ├── TodoInput
│   │   │   │   ├── TodoInput.css
│   │   │   │   └── TodoInput.tsx
│   │   │   └── TodoList
│   │   │       ├── TodoList.css
│   │   │       └── TodoList.tsx
│   │   ├── global.d.ts
│   │   ├── main.tsx
│   │   ├── reset.css
│   │   ├── services
│   │   │   └── tasksApi.ts
│   │   └── utils
│   │       └── electron.ts
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── package-lock.json
├── package.json
└── README.md
```

## Installation & Scripts

### Backend

```bash
cd backend
npm install        # Install dependencies
npm run dev        # Start backend server
```

### Frontend (React + Express)

```bash
cd frontend
npm install        # Install dependencies
npm run dev        # Start frontend app
```

### Desktop (Electron)

```bash
npm install          # Install dependencies in root
npm run dev:electron # Start Electron app
npm run build:electron # Build Electron app (tested on Mac CM4 only)
```

## Features

* CRUD tasks via REST API or Electron IPC
* Validation with Zod (backend)
* Add, edit, delete tasks
* Toggle task completion
* Light/Dark theme toggle
* Scroll to newly added task
* Animated task list
* Remaining tasks counter
* Works as web app (React + Express) or desktop app (Electron + SQLite)
