from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List

router = APIRouter()

class Task(BaseModel):
    taskId: str
    description: str = ""
    status: str

class TaskStatusUpdate(BaseModel):
    status: str

# In-memory task store for example
_tasks = {}

@router.get("/", response_model=List[Task])
async def list_tasks():
    return list(_tasks.values())

@router.put("/{taskId}")
async def update_task_status(taskId: str, status_update: TaskStatusUpdate):
    if taskId not in _tasks:
        raise HTTPException(status_code=404, detail="Task not found")
    task = _tasks[taskId]
    task.status = status_update.status
    _tasks[taskId] = task
    return task
