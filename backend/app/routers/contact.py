from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.contact import ContactInfo, Branch, FAQ, ContactMessage
from ..schemas.contact import (
    ContactInfo as ContactInfoSchema, ContactInfoCreate, ContactInfoUpdate,
    Branch as BranchSchema, BranchCreate, BranchUpdate,
    FAQ as FAQSchema, FAQCreate, FAQUpdate,
    ContactMessage as ContactMessageSchema, ContactMessageCreate, ContactMessageUpdate
)
from ..utils.dependencies import get_current_active_admin
from ..models.user import User

router = APIRouter(prefix="/api/contact", tags=["Contact"])


# Contact Info Endpoints
@router.get("/info", response_model=List[ContactInfoSchema])
def get_contact_info(db: Session = Depends(get_db)):
    """Get all contact information"""
    return db.query(ContactInfo).all()


@router.post("/info", response_model=ContactInfoSchema, status_code=status.HTTP_201_CREATED)
def create_contact_info(
    info_data: ContactInfoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create new contact information"""
    new_info = ContactInfo(**info_data.model_dump())
    db.add(new_info)
    db.commit()
    db.refresh(new_info)
    return new_info


@router.put("/info/{info_id}", response_model=ContactInfoSchema)
def update_contact_info(
    info_id: int,
    info_data: ContactInfoUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update contact information"""
    info = db.query(ContactInfo).filter(ContactInfo.id == info_id).first()
    if not info:
        raise HTTPException(status_code=404, detail="Contact info not found")
    
    for key, value in info_data.model_dump().items():
        setattr(info, key, value)
    
    db.commit()
    db.refresh(info)
    return info


@router.delete("/info/{info_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contact_info(
    info_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete contact information"""
    info = db.query(ContactInfo).filter(ContactInfo.id == info_id).first()
    if not info:
        raise HTTPException(status_code=404, detail="Contact info not found")
    
    db.delete(info)
    db.commit()
    return None


# Branches Endpoints
@router.get("/branches", response_model=List[BranchSchema])
def get_branches(db: Session = Depends(get_db)):
    """Get all branches"""
    return db.query(Branch).all()


@router.post("/branches", response_model=BranchSchema, status_code=status.HTTP_201_CREATED)
def create_branch(
    branch_data: BranchCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new branch"""
    new_branch = Branch(**branch_data.model_dump())
    db.add(new_branch)
    db.commit()
    db.refresh(new_branch)
    return new_branch


@router.put("/branches/{branch_id}", response_model=BranchSchema)
def update_branch(
    branch_id: int,
    branch_data: BranchUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a branch"""
    branch = db.query(Branch).filter(Branch.id == branch_id).first()
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found")
    
    for key, value in branch_data.model_dump().items():
        setattr(branch, key, value)
    
    db.commit()
    db.refresh(branch)
    return branch


@router.delete("/branches/{branch_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_branch(
    branch_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a branch"""
    branch = db.query(Branch).filter(Branch.id == branch_id).first()
    if not branch:
        raise HTTPException(status_code=404, detail="Branch not found")
    
    db.delete(branch)
    db.commit()
    return None


# FAQs Endpoints
@router.get("/faqs", response_model=List[FAQSchema])
def get_faqs(db: Session = Depends(get_db)):
    """Get all FAQs"""
    return db.query(FAQ).all()


@router.post("/faqs", response_model=FAQSchema, status_code=status.HTTP_201_CREATED)
def create_faq(
    faq_data: FAQCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new FAQ"""
    new_faq = FAQ(**faq_data.model_dump())
    db.add(new_faq)
    db.commit()
    db.refresh(new_faq)
    return new_faq


@router.put("/faqs/{faq_id}", response_model=FAQSchema)
def update_faq(
    faq_id: int,
    faq_data: FAQUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a FAQ"""
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    
    for key, value in faq_data.model_dump().items():
        setattr(faq, key, value)
    
    db.commit()
    db.refresh(faq)
    return faq


@router.delete("/faqs/{faq_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_faq(
    faq_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a FAQ"""
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    
    db.delete(faq)
    db.commit()
    return None


# Contact Messages Endpoints
@router.get("/messages", response_model=List[ContactMessageSchema])
def get_contact_messages(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Get all contact messages (admin only)"""
    return db.query(ContactMessage).order_by(ContactMessage.created_at.desc()).all()


@router.post("/messages", response_model=ContactMessageSchema, status_code=status.HTTP_201_CREATED)
def create_contact_message(
    message_data: ContactMessageCreate,
    db: Session = Depends(get_db)
):
    """Create a new contact message (public endpoint)"""
    new_message = ContactMessage(**message_data.model_dump())
    db.add(new_message)
    db.commit()
    db.refresh(new_message)
    return new_message


@router.put("/messages/{message_id}", response_model=ContactMessageSchema)
def update_contact_message(
    message_id: int,
    message_data: ContactMessageUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update contact message status (admin only)"""
    message = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not message:
        raise HTTPException(status_code=404, detail="Contact message not found")
    
    for key, value in message_data.model_dump().items():
        setattr(message, key, value)
    
    db.commit()
    db.refresh(message)
    return message


@router.delete("/messages/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contact_message(
    message_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a contact message (admin only)"""
    message = db.query(ContactMessage).filter(ContactMessage.id == message_id).first()
    if not message:
        raise HTTPException(status_code=404, detail="Contact message not found")
    
    db.delete(message)
    db.commit()
    return None
