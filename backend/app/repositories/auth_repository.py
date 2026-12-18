
from sqlmodel import Session, select

from app.db.models import User



def create_user(
    db: Session,
    user_data,
    hashed_password: str
):

    new_user = User(
        full_name=user_data.full_name,
        email=user_data.email,
        hashed_password=hashed_password
    )

    db.add(new_user)

    db.commit()

    db.refresh(new_user)

    return new_user


def get_user_by_email(
    db: Session,
    email: str
):

    statement = select(User).where(
        User.email == email
    )

    return db.exec(statement).first()



def get_all_users(
    db: Session
):

    statement = select(User)

    users = db.exec(statement).all()

    return users
