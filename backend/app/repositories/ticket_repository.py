from sqlmodel import Session, select

from app.db.models import Tickets, Status, Priority
from app.db.models import User

def create_ticket(
    db: Session,
    ticket_data,
    current_user: User
):
    new_ticket = Tickets(
        title = ticket_data.title,
        description = ticket_data.description,
        priority = ticket_data.priority,
        created_by= current_user.id
    )
    db.add(new_ticket)

    db.commit()

    db.refresh(new_ticket)

    return new_ticket


