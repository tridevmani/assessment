
from fastapi import HTTPException, status
from sqlmodel import Session

from app.repositories.ticket_repository import create_ticket
from app.repositories.ticket_repository import (
    get_ticket_by_id,
    save_ticket_status,
    get_all_tickets
)

from app.schemas.tickets_schema import Updatedticketresopnse
from app.db.models import Status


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

    new_ticket_data = new_ticket.model_dump()

    new_ticket_data["created_by_name"] = current_user.full_name

    return new_ticket_data


def get_tickets(
    db,
    current_user,
    status=None,
    search=None
):

    return get_all_tickets(
        db,
        current_user,
        status,
        search
    )


def update_ticket_status(
    db,
    ticket_id,
    new_status,
    current_user
):

    ticket = get_ticket_by_id(
        db,
        ticket_id
    )

    if ticket is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ticket not found"
        )

    if ticket.created_by != current_user.id:

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="ownership violation not authorized to change the status"
        )

    if ticket.status == Status.RESOLVED and new_status == Status.OPEN:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="resolved tickets cannot be opened"
        )

    updated_ticket = save_ticket_status(
        db,
        ticket,
        new_status
    )

    return Updatedticketresopnse(
        status=updated_ticket.status,
        created_by_name=current_user.full_name,
        updated_at=updated_ticket.updated_at
    )
