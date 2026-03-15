# AMC Thesis Roadmap Web

This repository contains the initial foundation for a web application that helps prepare for a bachelor's thesis defense on Automatic Modulation Classification (AMC) of radio-frequency (RF) signals.

The product is designed to answer three questions:

1. What should be learned first?
2. What project proves mastery of that knowledge?
3. How does each step prepare the student for thesis questions on proof day?

## Product Focus

The roadmap is specialized for a thesis about:

- Automatic Modulation Classification (AMC)
- RF signal processing
- Complex baseband I/Q samples
- Channel noise and SNR variation
- Comparison of feature-based ML methods and CNN-based deep learning
- Evaluation using the RadioML dataset

## Architecture

- `frontend/`: React + TypeScript UI for roadmap, stages, competencies, and progress
- `backend/`: FastAPI + SQLAlchemy API for roadmap generation, topics, projects, progress, and thesis readiness
- `docs/`: product and domain documentation

## Current Status

This is a deployable MVP foundation intended to be expanded into a full production system.

Included now:

- AMC-specific roadmap data model
- thesis competency mapping
- FastAPI route skeleton
- Next.js dashboard MVP
- interactive topic completion UI
- database-backed progress endpoint with SQLite
- environment-based frontend and backend configuration
- clear documentation of the product scope

Not yet included:

- PostgreSQL integration
- authentication
- true ML recommendation engine
- background jobs
- quiz engine
- OpenAI assistant integration

## Local Run

### Docker

Run everything with one command from the repository root:

```powershell
docker compose up --build
```

Then open:

`http://localhost:3000`

The backend API will be available at:

`http://localhost:8000`

### Backend

1. Create a virtual environment inside `backend/`.
2. Install dependencies from `backend/requirements.txt`.
3. Run `python run.py` from `backend/`.
4. Optional shortcut: run `scripts/start-backend.ps1` from the repo root.

### Backend Commands for users who dont have docker installed:

1.  `cd backend`
2.  `python -m pip install -r requirements.txt`
3.  `python run.py`

### Frontend

1. Install dependencies inside `frontend/`.
2. Copy `frontend/.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_API_BASE_URL` to your backend URL if needed.
4. Run `npm run dev` from `frontend/`.
5. Optional shortcut: run `scripts/start-frontend.ps1` from the repo root.

### Frontend Commands for users who dont have docker installed:

1. `cd frontend`
2. `npm install`
3. `npm run dev`

### Finally open:

1. `http://localhost:3000`

## Deployment Direction

- Deploy the frontend to Vercel or another Next.js host.
- Deploy the FastAPI backend to Render, Railway, or another Python host.
- Copy `backend/.env.example` into your deployment environment variables.
- Point `NEXT_PUBLIC_API_BASE_URL` to the deployed API URL.
- Replace SQLite with PostgreSQL before real public use.

## Suggested Next Steps

1. Migrate from SQLite to PostgreSQL.
2. Add authentication for your personal dashboard.
3. Add roadmap graph visualization with React Flow.
4. Add quiz validation and thesis-question practice.
5. Add resource upload and thesis notes pages.
