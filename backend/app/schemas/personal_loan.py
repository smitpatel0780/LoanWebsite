from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


# Personal Loan Schemas
class PersonalLoanBase(BaseModel):
    title: str
    description: str
    rate: str
    link: Optional[str] = None
    detailedDescription: Optional[str] = None
    benefits: List[str]
    eligibility: List[str]
    image_url: Optional[str] = None


class PersonalLoanCreate(PersonalLoanBase):
    pass


class PersonalLoanUpdate(PersonalLoanBase):
    pass


class PersonalLoan(PersonalLoanBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# Personal Loan Feature Schemas
class PersonalLoanFeatureBase(BaseModel):
    feature: str


class PersonalLoanFeatureCreate(PersonalLoanFeatureBase):
    pass


class PersonalLoanFeatureUpdate(PersonalLoanFeatureBase):
    pass


class PersonalLoanFeature(PersonalLoanFeatureBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class PersonalLoanFeaturesUpdate(BaseModel):
    features: List[str]
