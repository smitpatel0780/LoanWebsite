from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.credit_card import CreditCard, CreditCardFeature
from ..schemas.credit_card import (
    CreditCard as CreditCardSchema,
    CreditCardCreate, CreditCardUpdate,
    CreditCardFeature as CreditCardFeatureSchema,
    CreditCardFeaturesUpdate
)
from ..utils.dependencies import get_current_active_admin
from ..models.user import User

router = APIRouter(prefix="/api/credit-cards", tags=["Credit Cards"])


# Credit Card Features Endpoints (must be before parameterized routes)
@router.get("/features", response_model=List[str])
def get_credit_card_features(db: Session = Depends(get_db)):
    """Get all credit card features"""
    features = db.query(CreditCardFeature).all()
    return [f.feature for f in features]


@router.put("/features", response_model=List[str])
def update_credit_card_features(
    features_data: CreditCardFeaturesUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update credit card features (replaces all)"""
    # Filter out empty strings
    valid_features = [f.strip() for f in features_data.features if f.strip()]
    
    # Delete all existing features
    db.query(CreditCardFeature).delete()
    
    # Add new features
    for feature_text in valid_features:
        new_feature = CreditCardFeature(feature=feature_text)
        db.add(new_feature)
    
    db.commit()
    return valid_features


# Credit Cards Endpoints
@router.get("", response_model=List[CreditCardSchema])
def get_credit_cards(db: Session = Depends(get_db)):
    """Get all credit cards"""
    return db.query(CreditCard).all()


@router.post("", response_model=CreditCardSchema, status_code=status.HTTP_201_CREATED)
def create_credit_card(
    card_data: CreditCardCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new credit card"""
    new_card = CreditCard(**card_data.model_dump())
    db.add(new_card)
    db.commit()
    db.refresh(new_card)
    return new_card


@router.put("/{card_id}", response_model=CreditCardSchema)
def update_credit_card(
    card_id: int,
    card_data: CreditCardUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a credit card"""
    card = db.query(CreditCard).filter(CreditCard.id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Credit card not found")
    
    for key, value in card_data.model_dump().items():
        setattr(card, key, value)
    
    db.commit()
    db.refresh(card)
    return card


@router.delete("/{card_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_credit_card(
    card_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a credit card"""
    card = db.query(CreditCard).filter(CreditCard.id == card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Credit card not found")
    
    db.delete(card)
    db.commit()
    return None
