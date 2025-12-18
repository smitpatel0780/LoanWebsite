from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.personal_loan import PersonalLoan, PersonalLoanFeature
from ..schemas.personal_loan import (
    PersonalLoan as PersonalLoanSchema,
    PersonalLoanCreate, PersonalLoanUpdate,
    PersonalLoanFeaturesUpdate
)
from ..utils.dependencies import get_current_active_admin
from ..models.user import User

router = APIRouter(prefix="/api/personal-loans", tags=["Personal Loans"])


# Personal Loan Features Endpoints (must be before parameterized routes)
@router.get("/features", response_model=List[str])
def get_personal_loan_features(db: Session = Depends(get_db)):
    """Get all personal loan features"""
    features = db.query(PersonalLoanFeature).all()
    return [f.feature for f in features]


@router.put("/features", response_model=List[str])
def update_personal_loan_features(
    features_data: PersonalLoanFeaturesUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update personal loan features (replaces all)"""
    # Filter out empty strings
    valid_features = [f.strip() for f in features_data.features if f.strip()]
    
    # Delete all existing features
    db.query(PersonalLoanFeature).delete()
    
    # Add new features
    for feature_text in valid_features:
        new_feature = PersonalLoanFeature(feature=feature_text)
        db.add(new_feature)
    
    db.commit()
    return valid_features


# Personal Loans Endpoints
@router.get("", response_model=List[PersonalLoanSchema])
def get_personal_loans(db: Session = Depends(get_db)):
    """Get all personal loans"""
    return db.query(PersonalLoan).all()


@router.post("", response_model=PersonalLoanSchema, status_code=status.HTTP_201_CREATED)
def create_personal_loan(
    loan_data: PersonalLoanCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new personal loan"""
    new_loan = PersonalLoan(**loan_data.model_dump())
    db.add(new_loan)
    db.commit()
    db.refresh(new_loan)
    return new_loan


@router.put("/{loan_id}", response_model=PersonalLoanSchema)
def update_personal_loan(
    loan_id: int,
    loan_data: PersonalLoanUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a personal loan"""
    loan = db.query(PersonalLoan).filter(PersonalLoan.id == loan_id).first()
    if not loan:
        raise HTTPException(status_code=404, detail="Personal loan not found")
    
    for key, value in loan_data.model_dump().items():
        setattr(loan, key, value)
    
    db.commit()
    db.refresh(loan)
    return loan


@router.delete("/{loan_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_personal_loan(
    loan_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a personal loan"""
    loan = db.query(PersonalLoan).filter(PersonalLoan.id == loan_id).first()
    if not loan:
        raise HTTPException(status_code=404, detail="Personal loan not found")
    
    db.delete(loan)
    db.commit()
    return None
