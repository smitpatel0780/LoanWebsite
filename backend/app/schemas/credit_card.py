from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


# Credit Card Schemas
class CreditCardBase(BaseModel):
    name: str
    type: str
    cashback: str
    annualFee: str = None
    benefits: List[str]
    color: Optional[str] = None
    link: Optional[str] = None


class CreditCardCreate(CreditCardBase):
    pass


class CreditCardUpdate(CreditCardBase):
    pass


class CreditCard(CreditCardBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
        


# Credit Card Feature Schemas
class CreditCardFeatureBase(BaseModel):
    feature: str


class CreditCardFeatureCreate(CreditCardFeatureBase):
    pass


class CreditCardFeatureUpdate(CreditCardFeatureBase):
    pass


class CreditCardFeature(CreditCardFeatureBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class CreditCardFeaturesUpdate(BaseModel):
    features: List[str]
