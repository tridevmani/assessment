
from sqlmodel import Session

from app.services import auth_service

from fastapi import Request



def register_user_controller(
    db: Session,
    user_data
):

    return auth_service.register_user(
        db,
        user_data
    )



def get_users_controller(
    db: Session
):

    return auth_service.get_users(db)


def login_user_controller(
    db: Session,
    user_data
):
    return auth_service.login_user(db, user_data)


def get_current_user_controller(
    request: Request,
    db: Session
):
    return auth_service.get_current_user(
        request,
        db
    )