from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session
from typing import List, Optional
import os
import shutil
from pathlib import Path
from ..database import get_db
from ..models.partner import Partner
from ..schemas.partner import (
    Partner as PartnerSchema,
)
from ..utils.dependencies import get_current_active_admin
from ..models.user import User

router = APIRouter(prefix="/api/partners", tags=["Partners"])


# Partners Endpoints
@router.get("", response_model=List[PartnerSchema])
def get_partners(db: Session = Depends(get_db)):
    """Get all partners"""
    return db.query(Partner).all()


@router.post("", response_model=PartnerSchema, status_code=status.HTTP_201_CREATED)
def create_partner(
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new partner"""
    # Handle image upload
    image_url = None
    if image:
        # Ensure upload directory exists
        upload_dir = Path("uploads/partners")
        upload_dir.mkdir(parents=True, exist_ok=True)

        # Generate unique filename
        file_extension = os.path.splitext(image.filename)[1]
        import uuid
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = upload_dir / unique_filename

        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        image_url = f"uploads/partners/{unique_filename}"

    new_partner = Partner(
        image_url=image_url
    )
    db.add(new_partner)
    db.commit()
    db.refresh(new_partner)
    return new_partner


@router.put("/{partner_id}", response_model=PartnerSchema)
def update_partner(
    partner_id: int,
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a partner"""
    partner = db.query(Partner).filter(Partner.id == partner_id).first()
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    
    # Handle image upload
    image_url = partner.image_url  # Keep existing image if no new one
    if image:
        # Ensure upload directory exists
        upload_dir = Path("uploads/partners")
        upload_dir.mkdir(parents=True, exist_ok=True)

        # Generate unique filename
        file_extension = os.path.splitext(image.filename)[1]
        import uuid
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = upload_dir / unique_filename

        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        image_url = f"uploads/partners/{unique_filename}"

    # Update partner
    partner.image_url = image_url
    
    db.commit()
    db.refresh(partner)
    return partner


@router.delete("/{partner_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_partner(
    partner_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a partner"""
    partner = db.query(Partner).filter(Partner.id == partner_id).first()
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    
    db.delete(partner)
    db.commit()
    return None