import uuid
from datetime import datetime, timezone
from typing import Optional

from sqlmodel import SQLModel, Field, String, Column
from sqlalchemy import Enum as SAEnum, ForeignKey
from enum import Enum

class User(SQLModel, table=True):

    __tablename__ = "users"

    id: uuid.UUID = Field( default_factory=uuid.uuid4,primary_key=True,nullable=False)

    full_name: str = Field(max_length=100,nullable=False)

    email: str = Field(max_length=150,unique=True,index=True,nullable=False)

    hashed_password: str = Field(max_length=255,nullable=False)

    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc),nullable=False)



class Status(str, Enum):
    OPEN = "OPEN"
    IN_PROGRESS = "IN_PROGRESS"
    RESOLVED = "RESOLVED"

class Priority(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"

class Tickets(SQLModel, table=True):

    __tablename__ = "Tickets"
    
    id: uuid.UUID = Field( default_factory=uuid.uuid4,primary_key=True,nullable=False)
    title: str = Field(nullable=False)
    description: str = Field(nullable=False)
    status: Status = Field(sa_column=Column(SAEnum(Status, native_enum=False), default=Status.OPEN,nullable=False,server_default="OPEN")) 
    priority: Priority = Field(sa_column=Column(SAEnum(Priority, native_enum=False), default=Priority.MEDIUM,nullable=False,server_default="MEDIUM"))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc),nullable=False)
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc),nullable=False)
    created_by: uuid.UUID = Field(foreign_key="users.id",nullable=False)

