from uuid import UUID
from datetime import datetime
from enum import Enum

from pydantic import BaseModel, Field, ConfigDict


class Priority(str, Enum):
    LOW="LOW"
    MEDIUM="MEDIUM"
    HIGH="HIGH"

class Status(str, Enum):
    OPEN = "OPEN"
    IN_PROGRESS = "IN_PROGRESS"
    RESOLVED = "RESOLVED"
    
class Createticket(BaseModel):
    title: str = Field(min_length=5,max_length=120)
    description: str = Field(min_length=10)
    priority: Priority



class Ticketresponse(BaseModel):
    id: UUID
    title: str
    description: str
    status: Status
    priority: Priority
    created_at: datetime
    updated_at : datetime
    
    


    


