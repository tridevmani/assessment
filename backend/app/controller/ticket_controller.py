
from sqlmodel import Session
from app.services.tickets_service import register_ticket, get_tickets, update_ticket_status

def register_ticket_controller(
    db: Session,
    ticket_data,
    current_user
):
    return register_ticket(
        db,
        ticket_data,
        current_user
    )


def get_tickets_controller(
    db: Session,
    current_user,
    status=None,
    search=None
):
    return get_tickets(
        db,
        current_user,
        status,
        search
    )


def update_ticket_status_controller(
    db,
    ticket_id,
    new_status,
    current_user
):

    return update_ticket_status(
        db,
        ticket_id,
        new_status,
        current_user
    )
