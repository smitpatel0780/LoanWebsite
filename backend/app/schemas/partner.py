from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# Partner Schemas
class PartnerBase(BaseModel):
    image_url: Optional[str] = None


class PartnerCreate(PartnerBase):
    pass


class PartnerUpdate(PartnerBase):
    pass


class Partner(PartnerBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True