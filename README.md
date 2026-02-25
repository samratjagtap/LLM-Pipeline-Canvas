# LLM Pipeline Builder

A visual, node-based pipeline editor for building data and LLM workflows. Drag and drop nodes onto a canvas, connect them, and design pipelines. The **frontend** is a React Flow app; the **backend** validates pipelines and checks that the graph is a DAG (Directed Acyclic Graph).

## Features

- **Visual canvas** — React Flow–based editor with drag-and-drop nodes and connections
- **Node types** — Input, Output, LLM, Text, Number, Condition, Transform, Merge, Filter
- **Pipeline validation** — Backend API parses the graph and reports node count, edge count, and whether it’s a DAG
- **Dark / light theme** — Toggle and persistent theme preference
- **Minimap & controls** — Zoom, fit view, and minimap for large graphs

## Prerequisites

- **Node.js** 16.x or newer (18+ recommended) — for the frontend
- **npm** (comes with Node.js)
- **Python** 3.8 or newer — for the backend
- **pip** (Python package manager)

Check versions:

```bash
node -v
npm -v
python --version
# or: py -3 --version   (on Windows)
```

[Download Node.js](https://nodejs.org/) | [Download Python](https://www.python.org/downloads/)

---

## Quick start (run both frontend and backend)

You need **two terminals**: one for the backend, one for the frontend.

### 1. Clone and go to the repo

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### 2. Backend (Terminal 1)

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be at **http://localhost:8000**.  
- Health check: http://localhost:8000/  
- API docs: http://localhost:8000/docs  

### 3. Frontend (Terminal 2)

Open a new terminal in the repo root, then:

```bash
cd frontend
npm install
npm start
```

Frontend will open at **http://localhost:3000**.

### 4. Test the full flow

1. In the app, add some nodes and connect them.
2. Click **Submit** to send the pipeline to the backend.
3. The modal shows **Number of Nodes**, **Number of Edges**, and **Is DAG** from the backend.

If the backend isn’t running, Submit will show an error and remind you to start the server on http://localhost:8000.

---

## Backend

- **Stack:** FastAPI, Pydantic, Uvicorn
- **Port:** 8000 (frontend expects this)

### Endpoints

| Method | Path               | Description |
|--------|--------------------|-------------|
| GET    | `/`                | Health check (`{"Ping":"Pong"}`) |
| POST   | `/pipelines/parse` | Body: `{ "nodes": [...], "edges": [...] }`. Returns `num_nodes`, `num_edges`, `is_dag` |

### Setup (detailed)

```bash
cd backend
python -m venv venv
# Activate venv:
#   Windows:  venv\Scripts\activate
#   macOS/Linux:  source venv/bin/activate
pip install -r requirements.txt
```

### Run

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

---

## Frontend

- **Stack:** React 18, React Flow, Zustand, Framer Motion, Create React App
- **Port:** 3000

### Setup (detailed)

```bash
cd frontend
npm install
```

### Run development server

```bash
npm start
```

Opens http://localhost:3000. Use the canvas and **Submit** to call the backend.

### Run tests

```bash
npm test
```

Exit with `q` when done.

### Production build

```bash
npm run build
```

Output is in `frontend/build`. Deploy that folder to any static host (e.g. Vercel, Netlify, GitHub Pages). For production, point the frontend to your deployed backend URL (e.g. via env) instead of `http://localhost:8000`.

---

## Project structure

```
.
├── backend/
│   ├── main.py           # FastAPI app, / and /pipelines/parse
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── ui.js         # Pipeline canvas (React Flow)
│   │   ├── store.js      # Global state (nodes, edges, theme)
│   │   ├── submit.js     # Submit button and API call to backend
│   │   ├── toolbar.js
│   │   ├── App.js
│   │   └── nodes/        # Custom node components
│   ├── package.json
│   └── README.md
└── README.md             # This file
```

---

## Tech stack summary

| Part      | Technologies |
|-----------|----------------|
| Frontend  | React 18, React Flow, Zustand, Framer Motion, Create React App |
| Backend   | FastAPI, Pydantic, Uvicorn |
