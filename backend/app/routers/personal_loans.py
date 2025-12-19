from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List, Optional
import os
import shutil
from pathlib import Path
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
    title: str = Form(...),
    description: str = Form(...),
    rate: str = Form(...),
    link: Optional[str] = Form(None),
    detailedDescription: Optional[str] = Form(None),
    benefits: str = Form(...),  # JSON string
    eligibility: str = Form(...),  # JSON string
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new personal loan"""
    import json

    # Parse JSON strings
    benefits_list = json.loads(benefits)
    eligibility_list = json.loads(eligibility)

    # Handle image upload
    image_url = None
    if image:
        # Ensure upload directory exists
        upload_dir = Path("uploads/personal_loans")
        upload_dir.mkdir(parents=True, exist_ok=True)

        # Generate unique filename
        file_extension = os.path.splitext(image.filename)[1]
        import uuid
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = upload_dir / unique_filename

        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        image_url = f"uploads/personal_loans/{unique_filename}"

    new_loan = PersonalLoan(
        title=title,
        description=description,
        rate=rate,
        link=link,
        detailedDescription=detailedDescription,
        benefits=benefits_list,
        eligibility=eligibility_list,
        image_url=image_url
    )
    db.add(new_loan)
    db.commit()
    db.refresh(new_loan)
    return new_loan


@router.put("/{loan_id}", response_model=PersonalLoanSchema)
def update_personal_loan(
    loan_id: int,
    title: str = Form(...),
    description: str = Form(...),
    rate: str = Form(...),
    link: Optional[str] = Form(None),
    detailedDescription: Optional[str] = Form(None),
    benefits: str = Form(...),  # JSON string
    eligibility: str = Form(...),  # JSON string
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a personal loan"""
    import json

    loan = db.query(PersonalLoan).filter(PersonalLoan.id == loan_id).first()
    if not loan:
        raise HTTPException(status_code=404, detail="Personal loan not found")
    
    # Parse JSON strings
    benefits_list = json.loads(benefits)
    eligibility_list = json.loads(eligibility)

    # Handle image upload
    image_url = loan.image_url  # Keep existing image if no new one
    if image:
        # Ensure upload directory exists
        upload_dir = Path("uploads/personal_loans")
        upload_dir.mkdir(parents=True, exist_ok=True)

        # Generate unique filename
        file_extension = os.path.splitext(image.filename)[1]
        import uuid
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = upload_dir / unique_filename

        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        image_url = f"uploads/personal_loans/{unique_filename}"

    # Update loan
    loan.title = title
    loan.description = description
    loan.rate = rate
    loan.link = link
    loan.detailedDescription = detailedDescription
    loan.benefits = benefits_list
    loan.eligibility = eligibility_list
    loan.image_url = image_url
    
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
