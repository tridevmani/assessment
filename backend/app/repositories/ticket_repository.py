from sqlmodel import Session, select

from app.db.models import Tickets, Status, Priority
from app.db.models import User
from sqlalchemy import or_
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


def get_all_tickets(db: Session,status,search):
    statement = (select(Tickets, User.full_name).join(User,Tickets.created_by == User.id))

    if status:
        statement = statement.where(Tickets.status == status)
    if search:
        search_text = f"%{search}%"
        statement = statement.where(
            or_(
                Tickets.title.ilike(search_text),
                Tickets.description.ilike(search_text)
                
            )
         )
    statement = statement.order_by(Tickets_created_at.desc())

    results = db.exec(statement).all()



    statement = select(Tickets)

    tickets = db.exec(statement).all()

    return tickets



    