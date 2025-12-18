from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.business_loan import BusinessLoan, BusinessLoanFeature
from ..schemas.business_loan import (
    BusinessLoan as BusinessLoanSchema,
    BusinessLoanCreate, BusinessLoanUpdate,
    BusinessLoanFeaturesUpdate
)
from ..utils.dependencies import get_current_active_admin
from ..models.user import User

router = APIRouter(prefix="/api/business-loans", tags=["Business Loans"])


# Business Loan Features Endpoints (must be before parameterized routes)
@router.get("/features", response_model=List[str])
def get_business_loan_features(db: Session = Depends(get_db)):
    """Get all business loan features"""
    features = db.query(BusinessLoanFeature).all()
    return [f.feature for f in features]


@router.put("/features", response_model=List[str])
def update_business_loan_features(
    features_data: BusinessLoanFeaturesUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update business loan features (replaces all)"""
    # Filter out empty strings
    valid_features = [f.strip() for f in features_data.features if f.strip()]
    
    # Delete all existing features
    db.query(BusinessLoanFeature).delete()
    
    # Add new features
    for feature_text in valid_features:
        new_feature = BusinessLoanFeature(feature=feature_text)
        db.add(new_feature)
    
    db.commit()
    return valid_features


# Business Loans Endpoints
@router.get("", response_model=List[BusinessLoanSchema])
def get_business_loans(db: Session = Depends(get_db)):
    """Get all business loans"""
    return db.query(BusinessLoan).all()


@router.post("", response_model=BusinessLoanSchema, status_code=status.HTTP_201_CREATED)
def create_business_loan(
    loan_data: BusinessLoanCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new business loan"""
    new_loan = BusinessLoan(**loan_data.model_dump())
    db.add(new_loan)
    db.commit()
    db.refresh(new_loan)
    return new_loan


@router.put("/{loan_id}", response_model=BusinessLoanSchema)
def update_business_loan(
    loan_id: int,
    loan_data: BusinessLoanUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a business loan"""
    loan = db.query(BusinessLoan).filter(BusinessLoan.id == loan_id).first()
    if not loan:
        raise HTTPException(status_code=404, detail="Business loan not found")
    
    for key, value in loan_data.model_dump().items():
        setattr(loan, key, value)
    
    db.commit()
    db.refresh(loan)
    return loan


@router.delete("/{loan_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_business_loan(
    loan_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a business loan"""
    loan = db.query(BusinessLoan).filter(BusinessLoan.id == loan_id).first()
    if not loan:
        raise HTTPException(status_code=404, detail="Business loan not found")
    
    db.delete(loan)
    db.commit()
    return None
