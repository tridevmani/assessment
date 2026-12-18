from sqlmodel import Session
from app.services import tickets_service

def register_ticket_controller(
    db: Session,
    ticket_data,
    current_user
):
    return tickets_service.register_ticket(
        db,
        ticket_data,
        current_user
    )