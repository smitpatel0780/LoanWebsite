from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from typing import List
from ..database import get_db
from ..models.home import LoanCategory, WhyChooseUsFeature, HomeStat
from ..schemas.home import (
    LoanCategory as LoanCategorySchema, LoanCategoryUpdate,
    WhyChooseUsFeature as WhyChooseUsFeatureSchema, WhyChooseUsFeatureUpdate,
    HomeStat as HomeStatSchema, HomeStatUpdate
)
from ..utils.dependencies import get_current_active_admin
from ..models.user import User

router = APIRouter(prefix="/api/home", tags=["Home - Public & Admin"])


# Loan Categories Endpoints
@router.get("/loan-categories", response_model=List[LoanCategorySchema])
def get_loan_categories(db: Session = Depends(get_db)):
    """Get all loan categories (public access)"""
    return db.query(LoanCategory).all()


@router.post("/loan-categories", response_model=LoanCategorySchema, status_code=status.HTTP_201_CREATED)
def create_loan_category(
    category_data: LoanCategoryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new loan category (admin only)"""
    try:
        new_category = LoanCategory(**category_data.model_dump())
        db.add(new_category)
        db.commit()
        db.refresh(new_category)
        return new_category
    except IntegrityError as e:
        db.rollback()
        error_msg = str(e.orig) if hasattr(e, 'orig') else str(e)
        if "null value" in error_msg.lower():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Missing required fields. Please ensure all required fields are filled."
            )
        elif "duplicate" in error_msg.lower() or "unique" in error_msg.lower():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="A loan category with similar data already exists."
            )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Database error: {error_msg}"
        )
    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error occurred: {str(e)}"
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred: {str(e)}"
        )


@router.put("/loan-categories/{category_id}", response_model=LoanCategorySchema)
def update_loan_category(
    category_id: int,
    category_data: LoanCategoryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a loan category (admin only)"""
    try:
        category = db.query(LoanCategory).filter(LoanCategory.id == category_id).first()
        if not category:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Loan category with ID {category_id} not found"
            )
        
        for key, value in category_data.model_dump().items():
            setattr(category, key, value)
        
        db.commit()
        db.refresh(category)
        return category
    except HTTPException:
        raise
    except IntegrityError as e:
        db.rollback()
        error_msg = str(e.orig) if hasattr(e, 'orig') else str(e)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Database integrity error: {error_msg}"
        )
    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error occurred: {str(e)}"
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred: {str(e)}"
        )


@router.delete("/loan-categories/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_loan_category(
    category_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a loan category (admin only)"""
    category = db.query(LoanCategory).filter(LoanCategory.id == category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Loan category not found")
    
    db.delete(category)
    db.commit()
    return None


# Why Choose Us Features Endpoints
@router.get("/why-choose-us", response_model=List[WhyChooseUsFeatureSchema], response_model_by_alias=False)
def get_why_choose_us_features(db: Session = Depends(get_db)):
    """Get all why choose us features (public access)"""
    return db.query(WhyChooseUsFeature).all()


@router.post("/why-choose-us", response_model=WhyChooseUsFeatureSchema, status_code=status.HTTP_201_CREATED)
def create_why_choose_us_feature(
    feature_data: WhyChooseUsFeatureUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new why choose us feature (admin only)"""
    try:
        new_feature = WhyChooseUsFeature(**feature_data.model_dump())
        db.add(new_feature)
        db.commit()
        db.refresh(new_feature)
        return new_feature
    except IntegrityError as e:
        db.rollback()
        error_msg = str(e.orig) if hasattr(e, 'orig') else str(e)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Database integrity error: {error_msg}"
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred: {str(e)}"
        )


@router.put("/why-choose-us/{feature_id}", response_model=WhyChooseUsFeatureSchema)
def update_why_choose_us_feature(
    feature_id: int,
    feature_data: WhyChooseUsFeatureUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a why choose us feature (admin only)"""
    try:
        feature = db.query(WhyChooseUsFeature).filter(WhyChooseUsFeature.id == feature_id).first()
        if not feature:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Feature with ID {feature_id} not found"
            )
        
        for key, value in feature_data.model_dump().items():
            setattr(feature, key, value)
        
        db.commit()
        db.refresh(feature)
        return feature
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred: {str(e)}"
        )


@router.delete("/why-choose-us/{feature_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_why_choose_us_feature(
    feature_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a why choose us feature (admin only)"""
    feature = db.query(WhyChooseUsFeature).filter(WhyChooseUsFeature.id == feature_id).first()
    if not feature:
        raise HTTPException(status_code=404, detail="Feature not found")
    
    db.delete(feature)
    db.commit()
    return None


# Home Stats Endpoints
@router.get("/stats", response_model=List[HomeStatSchema])
def get_home_stats(db: Session = Depends(get_db)):
    """Get all home stats (public access)"""
    return db.query(HomeStat).all()


@router.post("/stats", response_model=HomeStatSchema, status_code=status.HTTP_201_CREATED)
def create_home_stat(
    stat_data: HomeStatUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new home stat (admin only)"""
    try:
        new_stat = HomeStat(**stat_data.model_dump())
        db.add(new_stat)
        db.commit()
        db.refresh(new_stat)
        return new_stat
    except IntegrityError as e:
        db.rollback()
        error_msg = str(e.orig) if hasattr(e, 'orig') else str(e)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Database integrity error: {error_msg}"
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred: {str(e)}"
        )


@router.put("/stats/{stat_id}", response_model=HomeStatSchema)
def update_home_stat(
    stat_id: int,
    stat_data: HomeStatUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a home stat (admin only)"""
    try:
        stat = db.query(HomeStat).filter(HomeStat.id == stat_id).first()
        if not stat:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Stat with ID {stat_id} not found"
            )
        
        for key, value in stat_data.model_dump().items():
            setattr(stat, key, value)
        
        db.commit()
        db.refresh(stat)
        return stat
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred: {str(e)}"
        )


@router.delete("/stats/{stat_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_home_stat(
    stat_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a home stat (admin only)"""
    stat = db.query(HomeStat).filter(HomeStat.id == stat_id).first()
    if not stat:
        raise HTTPException(status_code=404, detail="Stat not found")
    
    db.delete(stat)
    db.commit()
    return None
