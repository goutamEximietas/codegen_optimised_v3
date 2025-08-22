from fastapi import FastAPI
from app.api import tasks

app = FastAPI(title="Warehouse Orchestration Service")

app.include_router(tasks.router, prefix="/tasks")

@app.get("/health")
async def health_check():
    return {"status": "ok"}
