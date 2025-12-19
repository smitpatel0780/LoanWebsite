from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


# Business Loan Schemas
class BusinessLoanBase(BaseModel):
    title: str
    description: str
    amount: str
    icon_name: Optional[str] = None
    rate: str
    link: Optional[str] = None
    detailedDescription: Optional[str] = None
    benefits: List[str]
    eligibility: List[str]
    image_url: Optional[str] = None


class BusinessLoanCreate(BusinessLoanBase):
    pass


class BusinessLoanUpdate(BusinessLoanBase):
    pass


class BusinessLoan(BusinessLoanBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# Business Loan Feature Schemas
class BusinessLoanFeatureBase(BaseModel):
    feature: str


class BusinessLoanFeatureCreate(BusinessLoanFeatureBase):
    pass


class BusinessLoanFeatureUpdate(BusinessLoanFeatureBase):
    pass


class BusinessLoanFeature(BusinessLoanFeatureBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class BusinessLoanFeaturesUpdate(BaseModel):
    features: List[str]
