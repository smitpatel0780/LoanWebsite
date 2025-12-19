from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


# Loan Category Schemas
class LoanCategoryBase(BaseModel):
    title: str
    description: str
    features: List[str]
    amount: str
    icon_name: Optional[str] = None
    color: Optional[str] = None
    bgColor: Optional[str] = None
    link: Optional[str] = None


class LoanCategoryCreate(LoanCategoryBase):
    pass


class LoanCategoryUpdate(LoanCategoryBase):
    pass


class LoanCategory(LoanCategoryBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# Why Choose Us Feature Schemas
class WhyChooseUsFeatureBase(BaseModel):
    title: str
    description: str
    icon_name: Optional[str] = None
    color: Optional[str] = None
    bgColor: Optional[str] = None


class WhyChooseUsFeatureCreate(WhyChooseUsFeatureBase):
    pass


class WhyChooseUsFeatureUpdate(WhyChooseUsFeatureBase):
    pass


class WhyChooseUsFeature(WhyChooseUsFeatureBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# Home Stat Schemas
class HomeStatBase(BaseModel):
    end: int
    suffix: Optional[str] = None
    prefix: Optional[str] = None
    decimals: Optional[int] = None
    label: str


class HomeStatCreate(HomeStatBase):
    pass


class HomeStatUpdate(HomeStatBase):
    pass


class HomeStat(HomeStatBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
