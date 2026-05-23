# Repository Guide

- The repo has two active workspaces: `frontend/` and `backend/`; `frontend/AGENTS.md` adds a frontend-only Next.js warning, and `frontend/CLAUDE.md` points to it.
- Frontend app entry is `frontend/src/app`; its documented scripts are in `frontend/package.json` (`dev`, `build`, `start`).
- Frontend UI stack is Next.js 16 + React 19 + strict TypeScript + Tailwind v4 + shadcn/radix; keep `components.json` aliases and `src/app/globals.css` in sync.
- Frontend CopilotKit wiring lives in `frontend/src/app/api/copilotkit/route.ts`; it targets `LANGGRAPH_DEPLOYMENT_URL` or `http://localhost:8000/ai`.
- Backend entrypoint is `backend/src/main.py`; the graph is composed in `backend/src/graph/workflow.py` and settings live in `backend/src/config/config.py`.
- Backend runs on Python 3.14 with `uv.lock`; required env vars are `DEEPSEEK_API_KEY` and `POSTGRES_URL` from `backend/.env`.
- Treat `frontend/.env` and `backend/.env` as local secrets; do not commit them.
- Ignore generated directories such as `frontend/.next`, `frontend/node_modules`, `backend/.venv`, and `backend/__pycache__`.
