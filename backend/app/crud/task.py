from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.task import TaskCreate

def create_task(db: Session, task: TaskCreate, owner_id: int):
    """Creates a new task linked to a specific user ID."""
    
    db_task = Task(**task.model_dump(), owner_id=owner_id)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def get_tasks(db: Session, owner_id: int, is_admin: bool = False):
    """
    Retrieves tasks. 
    Admins see everything. Regular users only see their own.
    """
    if is_admin:
        return db.query(Task).all()
    return db.query(Task).filter(Task.owner_id == owner_id).all()

def get_task_by_id(db: Session, task_id: int):
    """Fetches a single task by its ID."""
    return db.query(Task).filter(Task.id == task_id).first()

def update_task(db: Session, db_task: Task, updates: dict):
    """Updates specific fields of an existing task."""
    for key, value in updates.items():
        setattr(db_task, key, value)
    db.commit()
    db.refresh(db_task)
    return db_task

def delete_task(db: Session, db_task: Task):
    """Removes a task from the database."""
    db.delete(db_task)
    db.commit()
    return True