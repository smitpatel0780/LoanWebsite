from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# Company Value Schemas
class CompanyValueBase(BaseModel):
    title: str
    description: str
    icon_name: Optional[str] = None


class CompanyValueCreate(CompanyValueBase):
    pass


class CompanyValueUpdate(CompanyValueBase):
    pass


class CompanyValue(CompanyValueBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# Team Member Schemas
class TeamMemberBase(BaseModel):
    name: str
    position: str
    description: str


class TeamMemberCreate(TeamMemberBase):
    pass


class TeamMemberUpdate(TeamMemberBase):
    pass


class TeamMember(TeamMemberBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# About Stat Schemas
class AboutStatBase(BaseModel):
    value: str
    label: str


class AboutStatCreate(AboutStatBase):
    pass


class AboutStatUpdate(AboutStatBase):
    pass


class AboutStat(AboutStatBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
