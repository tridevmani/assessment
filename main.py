from fastapi import FastAPI, Depends
from sqlmodel import SQLModel, select, Session

from app.db.models import User
from app.db.session import engine, get_session

app = FastAPI()


@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)


@app.post("/users/")
def create_user(user: User, session: Session = Depends(get_session)):
    session.add(user)
    session.commit()
    session.refresh(user)
    return user


@app.get("/users/")
def list_users(session: Session = Depends(get_session)):
    return session.exec(select(User)).all()