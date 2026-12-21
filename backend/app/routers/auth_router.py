from fastapi import APIRouter, Depends, status,Response, Request
from sqlmodel import Session, select
from pwdlib import PasswordHash
from typing import Optional
from app.db.session import get_session
from app.db.models import User
from app.db.models import Tickets
from app.repositories.auth_repository import create_user, get_all_users
from app.controller.auth_controller import register_user_controller
from app.controller.auth_controller import get_users_controller
from app.controller.ticket_controller import get_tickets_controller
from app.controller.auth_controller import login_user_controller
from app.controller.auth_controller import get_current_user_controller
from app.schemas.user import UserCreate, UserResponse, UserLogin, TokenResponse
from app.schemas.tickets_schema import  Createticket, Ticketresponse, Status
from app.repositories.ticket_repository import create_ticket
from app.controller.ticket_controller import register_ticket_controller
from app.services.auth_service import get_current_user


router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"]
)


@router.get("/users")
def get_users(db: Session = Depends(get_session)):
    return get_users_controller(db)


@router.post(
    "/register/",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register_user(
    user_data: UserCreate,
    db: Session = Depends(get_session)
):
    return register_user_controller(db, user_data)


@router.post("/login")
def login_user(
    user_data: UserLogin,
    response: Response,
    db: Session = Depends(get_session)
):

    tokens = login_user_controller(db, user_data)

    response.set_cookie(
        key="access_token",
        value=tokens["access_token"],
        httponly=True,
        secure=False,  
        samesite="lax",
        max_age=30 * 60,
        path="/"
    )
    print("RESPONSE HEADERS:", response.headers)
    response.set_cookie(
        key="refresh_token",
        value=tokens["refresh_token"],
        httponly=True,
        secure=False, 
        samesite="lax",
        max_age=7 * 24 * 60 * 60,
        path="/api/v1/auth"
    )
    
    return {
        
        "message": "Login successful"
    }

@router.post("/logout")
def logout_user(response: Response):

    response.set_cookie(
        key="access_token",
        value="",
        max_age=0,
        expires=0,
        httponly=True,
        secure=False,
        samesite="lax",
        path="/"
    )

    return{
        "message: Logout Sucessfully"
    }

@router.get("/me", response_model=UserResponse)
def get_current_user_details(

    current_user: User = Depends(get_current_user)
):
    return current_user

@router.post(
    "/tickets",
    response_model=Ticketresponse,
    status_code=status.HTTP_201_CREATED
    )
def register_ticket(
    ticket_data:  Createticket,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
    ):
    return register_ticket_controller(db,ticket_data,current_user)

@router.get("/tickets")
def get_tickets(
    status: Optional[Status] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_session),
):
    return get_tickets_controller(db, status, search)