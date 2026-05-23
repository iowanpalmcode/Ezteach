from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Dict
from datetime import datetime
import uuid

app = FastAPI(title="EzTeach API")

# In-memory store for prototype
PROJECTS: Dict[str, Dict] = {}


@app.get("/")
async def root():
    return {"message": "EzTeach backend running"}


@app.get("/api/projects")
async def list_projects():
    return {"projects": [ {"id": p["id"], "title": p["title"], "mode": p.get("mode"), "created_at": p.get("created_at")} for p in PROJECTS.values() ]}


class ProjectIn(BaseModel):
    title: str
    mode: str
    data: dict


@app.post("/api/projects", status_code=201)
async def create_project(payload: ProjectIn):
    pid = str(uuid.uuid4())
    now = datetime.utcnow().isoformat() + 'Z'
    PROJECTS[pid] = {"id": pid, "title": payload.title, "mode": payload.mode, "data": payload.data, "created_at": now}
    return {"id": pid, "ok": True}


@app.get("/api/projects/{project_id}")
async def get_project(project_id: str):
    p = PROJECTS.get(project_id)
    if not p:
        raise HTTPException(status_code=404, detail="Not found")
    return p
