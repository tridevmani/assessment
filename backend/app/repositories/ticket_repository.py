from sqlmodel import Session, select
from app.db.models import Tickets, Status, Priority
from app.db.models import User
from sqlalchemy import or_
from datetime import datetime, timezone
def create_ticket(
    db: Session,
    ticket_data,
    current_user: User
):

    new_ticket = Tickets(
        title=ticket_data.title,
        description=ticket_data.description,
        priority=ticket_data.priority,
        created_by=current_user.id
    )

    db.add(new_ticket)

    db.commit()

    db.refresh(new_ticket)
    return new_ticket


def get_all_tickets(
    db: Session,
    current_user: User,
    status=None,
    search=None
):

    
    statement = (select(Tickets, User.full_name).join(User,Tickets.created_by == User.id))

    
    statement = statement.where(Tickets.created_by == current_user.id)

   
    if status:
        statement = statement.where(Tickets.status == status)

   
    if search and search.strip():

        search_text = f"%{search}%"

        statement = statement.where(
            or_(
                Tickets.title.ilike(search_text),
                Tickets.description.ilike(search_text)
            )
        )

   
    statement = statement.order_by(
        Tickets.created_at.desc()
    )

    
    results = db.exec(statement).all()

   
    tickets = []

    for ticket, full_name in results:

        ticket_data = ticket.model_dump()

        ticket_data["created_by_name"] = full_name

        tickets.append(ticket_data)

    return tickets

def get_ticket_by_id(
    db: Session,
    ticket_id
):
    ticket = db.get(Tickets, ticket_id)

    return ticket


def save_ticket_status(
    db: Session,
    ticket,
    new_status
):

    ticket.status = new_status

    ticket.updated_at = datetime.now(timezone.utc)
    

    db.add(ticket)

    db.commit()

    db.refresh(ticket)

    return ticket