from pydantic import BaseModel, Field, EmailStr, field_validator
from typing import List, Optional
from datetime import datetime
import re


# Contact Info Schemas
class ContactInfoBase(BaseModel):
    title: str
    details: List[str]
    icon_name: Optional[str] = None
    color: Optional[str] = None
    bgColor: Optional[str] = None


class ContactInfoCreate(ContactInfoBase):
    pass


class ContactInfoUpdate(ContactInfoBase):
    pass


class ContactInfo(ContactInfoBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# Branch Schemas
class BranchBase(BaseModel):
    city: str
    address: str
    phone: str


class BranchCreate(BranchBase):
    pass


class BranchUpdate(BranchBase):
    pass


class Branch(BranchBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# FAQ Schemas
class FAQBase(BaseModel):
    question: str
    answer: str


class FAQCreate(FAQBase):
    pass


class FAQUpdate(FAQBase):
    pass


class FAQ(FAQBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# Contact Message Schemas
class ContactMessageBase(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    subject: str
    message: str


class ContactMessageCreate(ContactMessageBase):
    name: str = Field(..., min_length=2, max_length=100, description="Sender's full name")
    email: EmailStr = Field(..., description="Sender's email address")
    phone: Optional[str] = Field(None, max_length=20, description="Sender's phone number")
    subject: str = Field(..., min_length=3, max_length=200, description="Message subject")
    message: str = Field(..., min_length=10, max_length=1000, description="Message content")

    @field_validator('name')
    @classmethod
    def validate_name(cls, v: str) -> str:
        if not v.strip():
            raise ValueError('Name cannot be empty')
        return v.strip()

    @field_validator('subject')
    @classmethod
    def validate_subject(cls, v: str) -> str:
        if not v.strip():
            raise ValueError('Subject cannot be empty')
        return v.strip()

    @field_validator('message')
    @classmethod
    def validate_message(cls, v: str) -> str:
        if not v.strip():
            raise ValueError('Message cannot be empty')
        return v.strip()

    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v: Optional[str]) -> Optional[str]:
        if v and v.strip():
            # Remove spaces and common formatting characters
            cleaned = re.sub(r'[\s\-\(\)]', '', v)
            # Check if it contains only digits and optional + at the start
            if not re.match(r'^\+?\d{10,15}$', cleaned):
                raise ValueError('Phone number must be 10-15 digits')
            return v.strip()
        return v


class ContactMessageUpdate(BaseModel):
    status: str  # new, read, replied


class ContactMessage(ContactMessageBase):
    id: int
    status: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
