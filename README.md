# Not Another TodoList ™

## Description

Simple Todo List application with light/dark theme support and animated task list.

* Backend: **Express + SQLite + Zod validation**
* Frontend: **React + TypeScript**

## Structure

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
├── frontend
│   ├── biome.json
│   ├── index.html
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── pnpm-workspace.yaml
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
│   │   ├── main.tsx
│   │   ├── reset.css
│   │   └── services
│   │       └── tasksApi.ts
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   │   └── vite.config.ts
└── README.md
```

## Installation & Scripts

### Backend

```bash
cd backend
npm i        # install dependencies
npm run dev  # start backend server
```

### Frontend

```bash
cd frontend
pnpm i        # install dependencies
pnpm run dev  # start frontend app
```

## Features

* CRUD tasks via REST API
* Validation with Zod
* Add, edit, delete tasks
* Toggle task completion
* Light/Dark theme toggle
* Scroll to newly added task
* Animated task list
* Remaining tasks counter
