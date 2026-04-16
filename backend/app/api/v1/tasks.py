from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.db.database import get_db
from app.schemas.task import TaskCreate, TaskResponse
from app.crud import task as crud_task
from app.models.user import User
from app.api.v1.auth import get_current_user

router = APIRouter()

@router.post("/", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(task: TaskCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return crud_task.create_task(db=db, task=task, owner_id=current_user.id)

@router.get("/", response_model=List[TaskResponse])
def read_tasks(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # Pass 'is_admin' to the CRUD layer to determine what tasks to return
    is_admin = current_user.role == "admin"
    return crud_task.get_tasks(db=db, owner_id=current_user.id, is_admin=is_admin)

@router.put("/{task_id}", response_model=TaskResponse)
def update_task(task_id: int, task_update: dict, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_task = crud_task.get_task_by_id(db, task_id=task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Security: Ensure standard users can't edit other people's tasks
    if db_task.owner_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not enough permissions")
        
    return crud_task.update_task(db=db, db_task=db_task, updates=task_update)

@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_task = crud_task.get_task_by_id(db, task_id=task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
        
    if db_task.owner_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not enough permissions")
        
    crud_task.delete_task(db=db, db_task=db_task)
    return None