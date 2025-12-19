from sqlalchemy import Column, Integer, String, Text, JSON, DateTime
from sqlalchemy.sql import func
from ..database import Base


class PersonalLoan(Base):
    __tablename__ = "personal_loans"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    rate = Column(String, nullable=False)
    link = Column(String, nullable=True)
    detailedDescription = Column('detailed_description', Text, nullable=True)
    benefits = Column(JSON, nullable=False)  # Array of strings
    eligibility = Column(JSON, nullable=False)  # Array of strings
    image_url = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class PersonalLoanFeature(Base):
    __tablename__ = "personal_loan_features"

    id = Column(Integer, primary_key=True, index=True)
    feature = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
