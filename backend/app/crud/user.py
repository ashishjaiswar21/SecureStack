from sqlalchemy.orm import Session
from app.models.user import User
from app.schemas.user import UserCreate
from app.core.security import get_password_hash

def get_user_by_username(db: Session, username: str):
    """Fetches a user from the database by their username."""
    return db.query(User).filter(User.username == username).first()

def create_user(db: Session, user: UserCreate):
    """Hashes the password and saves a new user to the database."""
    hashed_password = get_password_hash(user.password)
    
  
    db_user = User(
        username=user.username, 
        hashed_password=hashed_password, 
        role=user.role
    )
    
 
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user