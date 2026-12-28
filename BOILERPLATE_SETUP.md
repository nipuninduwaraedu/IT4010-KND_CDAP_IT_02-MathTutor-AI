# Boilerplate setup (branch `boilerplate_setup`)

Placeholder pages and services so each member can continue their own module.
Only new files were added. No existing file was changed.

Written for: team members who will add their module's logic.

## Run it

Frontend (Next.js, port 3000):

    cd frontend
    npm install
    npm run dev

Auth service (FastAPI + SQLite, port 8001):

    cd backend
    python -m venv auth/.venv
    auth/.venv/Scripts/python.exe -m pip install -r auth/requirements.txt   (Windows)
    auth/.venv/Scripts/python.exe -m uvicorn auth.main:app --port 8001

- Pages: `/welcome` (home), `/login`, `/register`, `/dashboard/student`, `/dashboard/teacher`,
  `/dashboard/knowledge`, `/dashboard/misconceptions`, `/dashboard/feedback`, `/dashboard/recommendations`.
- The existing `/` (workspace) and `/recommendation` pages are unchanged.
- Auth endpoints: `POST /auth/register`, `POST /auth/login`, `GET /health`.
- The SQLite file is created at `backend/auth/data/auth.db` on first start. It is git-ignored.
- Set `AUTH_SECRET` in the environment for any shared run. The default is for local use only.

## Where each member adds code

Every placeholder has a `TODO: <owner>` comment.

| Module | Frontend page | Backend folder |
|---|---|---|
| Knowledge framework | `frontend/src/app/dashboard/knowledge/page.tsx` | `service-input-kb/` |
| Misconception detection | `frontend/src/app/dashboard/misconceptions/page.tsx` | `service-detection/` |
| Feedback | `frontend/src/app/dashboard/feedback/page.tsx` | `feedback_engine/` |
| Recommendations | `frontend/src/app/dashboard/recommendations/page.tsx` | `backend/recommendation/` |
| Student dashboard | `frontend/src/app/dashboard/student/page.tsx` | (uses the modules above) |
| Teacher dashboard | `frontend/src/app/dashboard/teacher/page.tsx` | (uses the modules above) |
| Auth (login/register) | `frontend/src/app/{login,register}/page.tsx`, `frontend/src/features/auth/` | `backend/auth/` |

## Health endpoints: NOT mounted yet

Each module has a `boilerplate_health.py` with a `GET /health` route. None of them is
mounted in its `main.py`. The owner adds the lines below to their own `main.py`.

backend/recommendation/main.py (add after `app = FastAPI(...)`):

    from recommendation.boilerplate_health import router as boilerplate_health_router
    app.include_router(boilerplate_health_router)

feedback_engine/app/main.py (`app` must already exist there):

    from .boilerplate_health import router as boilerplate_health_router
    app.include_router(boilerplate_health_router)

service-detection/app/main.py and service-input-kb/app/main.py: the same two lines, with the
import written for that module's package layout. Check the layout on that module's branch first.

## New files

Frontend (`frontend/src/`):
- `app/welcome/page.tsx`
- `app/login/page.tsx`, `app/register/page.tsx`
- `app/dashboard/layout.tsx`
- `app/dashboard/{student,teacher,knowledge,misconceptions,feedback,recommendations}/page.tsx`
- `components/boilerplate/AppHeader.tsx`, `components/boilerplate/DashboardPage.tsx`
- `features/auth/validation.ts`, `features/auth/session.ts`, `features/auth/api.ts`

Backend:
- `backend/auth/` : `__init__.py`, `main.py`, `routes.py`, `schemas.py`, `security.py`, `db.py`,
  `requirements.txt`, `.gitignore`, `tests/test_auth.py`
- `backend/recommendation/boilerplate_health.py`
- `feedback_engine/app/boilerplate_health.py`
- `service-detection/app/boilerplate_health.py`
- `service-input-kb/app/boilerplate_health.py`
- `BOILERPLATE_SETUP.md` (this file)

## Known limits (placeholders only)

- The dashboard redirect is client-side only (`app/dashboard/layout.tsx`). It is not a real access control.
- The session is kept in `localStorage`. This is a placeholder.
- No real data, models or accuracy figures are included. Every card says "Placeholder".

## Checks run

- Frontend lint: the 4 errors that remain are in existing files (`src/app/workspace/page.tsx`,
  `src/components/common/MathView.tsx`), not in the new files. The new files lint clean.
- Frontend build: compiles, TypeScript passes, all new routes are generated. The build then exits
  with code 1 on a Next.js security-version check. That check comes from `next` 16.4.2 in the existing
  `package.json`. It is not caused by these new files.
- Auth tests: 7 passed (`backend/auth`).
- Recommendation tests: 7 passed (`backend/recommendation/tests`).
