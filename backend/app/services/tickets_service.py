from fastapi import HTTPException, status, Depends
from sqlmodel import Session
from app.repositories.ticket_repository import create_ticket
from app.repositories.ticket_repository import get_all_tickets

def register_ticket(
    db: Session,
    ticket_data,
    current_user

):
    new_ticket = create_ticket(
        db,
        ticket_data,
        current_user
    )
    return new_ticket

def get_tickets(db: Session,status,search):
    tickets = get_all_tickets(db,status,search)
    return tickets