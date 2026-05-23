# EzTeach — MVP Specification

## Goal
Deliver a minimal, playable EzTeach MVP that demonstrates the core learning-by-building flow: a beginner-friendly Explore Mode (visual drag-and-drop), a simple Studio Mode entry point, and a lightweight backend for project storage and listing.

## Core Deliverables (MVP)
- Explore Mode: visual drag-and-drop canvas where users add blocks (Text, Decision, API) and connect simple flows.
- Studio Mode (lite): ability to view project JSON and open basic editing UI.
- Authentication: mocked / deferred (use Supabase/Firebase later) — initial MVP uses anonymous sessions.
- Backend: FastAPI endpoints for listing and saving projects; in-memory store for prototype.
- Offline/low-bandwidth: minimal assets, client-side persistence (localStorage) for projects.
- Gamification stub: XP counter and simple daily-streak placeholder in UI.

## Acceptance Criteria
- Users can add blocks from the toolbox to the canvas and see them listed (Explore Mode).
- Users can save a project to the backend (`POST /api/projects`) and retrieve project list (`GET /api/projects`).
- The frontend runs on low resources (no heavy libs beyond React/Tailwind/Vite) and is mobile-first responsive.
- Basic accessibility: semantic HTML, large tappable controls, color contrast suitable for low-end screens.

## API Contracts

Base: `/api`

- GET `/api/projects`
  - Response: 200 OK
  - Body: { projects: [{ id, title, mode, created_at }] }

- POST `/api/projects`
  - Request: { title: string, mode: 'explore'|'studio', data: object }
  - Response: 201 Created
  - Body: { id: string, ok: true }

- GET `/api/projects/{id}`
  - Response: 200 OK
  - Body: { id, title, mode, data }

## Data Models
- Project
  - id: string
  - title: string
  - mode: string
  - data: object (canvas blocks + metadata)
  - created_at: ISO timestamp

## Milestones
1. Repo scaffold + playground UI (done)
2. Drag/drop canvas + local persistence (this commit)
3. Backend save/list endpoints (this commit)
4. Basic Studio view (show project JSON)
5. Polish + tests + CI (next)
