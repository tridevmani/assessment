from sqlmodel import SQLModel, app.db.Session, create_engine

DATABASE_URL = "*******"

engine = create_engine(DATABASE_URL, echo=True)

def get_session():
    with Session(engine) as session:
        yield session
