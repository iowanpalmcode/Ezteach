# EzTeach — Monorepo Scaffold

This repository contains a minimal scaffold for the EzTeach MVP:

- `frontend`: React + Vite + Tailwind starter for Explore Mode
- `backend`: FastAPI minimal backend with sample endpoints

Quick start (Windows):

1. Frontend

```powershell
cd frontend
npm install
npm run dev
```

2. Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
