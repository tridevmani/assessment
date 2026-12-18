from fastapi import HTTPException, status, Depends
from sqlmodel import Session
from app.repositories.ticket_repository import create_ticket

def register_ticket(
    db: Session,
    ticket_data

):
    new_ticket = create_ticket(
        db,
        ticket_data,
        current_user
    )
    return new_ticket