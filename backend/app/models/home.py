from sqlalchemy import Column, Integer, String, Text, JSON, DateTime
from sqlalchemy.sql import func
from ..database import Base


class LoanCategory(Base):
    __tablename__ = "loan_categories"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    features = Column(JSON, nullable=False)  # Array of strings
    amount = Column(String, nullable=False)
    icon_name = Column(String, nullable=True)
    color = Column(String, nullable=True)
    bgColor = Column('bg_color', String, nullable=True)
    link = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class WhyChooseUsFeature(Base):
    __tablename__ = "why_choose_us_features"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    icon_name = Column(String, nullable=True)
    color = Column(String, nullable=True)
    bgColor = Column('bg_color', String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class HomeStat(Base):
    __tablename__ = "home_stats"

    id = Column(Integer, primary_key=True, index=True)
    end = Column(Integer, nullable=False)
    suffix = Column(String, nullable=True)
    prefix = Column(String, nullable=True)
    decimals = Column(Integer, nullable=True)
    label = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
