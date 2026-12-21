from app.core.security import create_access_token ,create_refresh_token, verify_access_token
from fastapi import HTTPException, status, Depends
from sqlmodel import Session
from pwdlib import PasswordHash
from fastapi import Request
from app.db.session import get_session
from app.repositories.auth_repository import (
    create_user,
    get_user_by_email,
    get_all_users
)

password_hash = PasswordHash.recommended()



def get_users(
    db: Session
):

    users = get_all_users(db)

    return users


def register_user(
    db: Session,
    user_data
):

    existing_user = get_user_by_email(
        db,
        user_data.email
    )

    if existing_user:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

  
    hashed_password = password_hash.hash(
        user_data.password
    )


    new_user = create_user(
        db,
        user_data,
        hashed_password
    )

    return new_user


def login_user(
    db: Session,
    user_data
):

   
    user = get_user_by_email(
        db,
        user_data.email
    )

   
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

   
    is_password_valid = password_hash.verify(
        user_data.password,
        user.hashed_password
    )

    if not is_password_valid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={"sub": user.email}
    )

    refresh_token = create_refresh_token(
        data={"sub": user.email}
    )

    
    return {
        "access_token": access_token,
       "refresh_token": refresh_token,
        "token_type": "bearer"
    }




def get_current_user(
    request: Request,
    db: Session = Depends(get_session)
):
    print("ALL COOKIES RECEIVED:", request.cookies)
    print("COOKIE HEADER:", request.headers.get("cookie"))


    token = request.cookies.get("access_token")
    #print(token)

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated"
        )

    payload = verify_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token"
        )

    email = payload.get("sub")

    if not email:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token payload"
        )

    user = get_user_by_email(db, email)

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )

    return user

