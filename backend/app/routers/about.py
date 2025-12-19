from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.about import CompanyValue, TeamMember, AboutStat
from ..schemas.about import (
    CompanyValue as CompanyValueSchema, CompanyValueUpdate,
    TeamMember as TeamMemberSchema, TeamMemberUpdate,
    AboutStat as AboutStatSchema, AboutStatUpdate
)
from ..utils.dependencies import get_current_active_admin
from ..models.user import User

router = APIRouter(prefix="/api/about", tags=["About"])


# Company Values Endpoints
@router.get("/values", response_model=List[CompanyValueSchema])
def get_company_values(db: Session = Depends(get_db)):
    """Get all company values (public access)"""
    return db.query(CompanyValue).all()


@router.post("/values", response_model=CompanyValueSchema, status_code=status.HTTP_201_CREATED)
def create_company_value(
    value_data: CompanyValueUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new company value (admin only)"""
    new_value = CompanyValue(**value_data.model_dump())
    db.add(new_value)
    db.commit()
    db.refresh(new_value)
    return new_value


@router.put("/values/{value_id}", response_model=CompanyValueSchema)
def update_company_value(
    value_id: int,
    value_data: CompanyValueUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a company value (admin only)"""
    value = db.query(CompanyValue).filter(CompanyValue.id == value_id).first()
    if not value:
        raise HTTPException(status_code=404, detail="Company value not found")
    
    for key, val in value_data.model_dump().items():
        setattr(value, key, val)
    
    db.commit()
    db.refresh(value)
    return value


@router.delete("/values/{value_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_company_value(
    value_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a company value (admin only)"""
    value = db.query(CompanyValue).filter(CompanyValue.id == value_id).first()
    if not value:
        raise HTTPException(status_code=404, detail="Company value not found")
    
    db.delete(value)
    db.commit()
    return None


# Team Members Endpoints
@router.get("/team", response_model=List[TeamMemberSchema])
def get_team_members(db: Session = Depends(get_db)):
    """Get all team members (public access)"""
    return db.query(TeamMember).all()


@router.post("/team", response_model=TeamMemberSchema, status_code=status.HTTP_201_CREATED)
def create_team_member(
    member_data: TeamMemberUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new team member (admin only)"""
    new_member = TeamMember(**member_data.model_dump())
    db.add(new_member)
    db.commit()
    db.refresh(new_member)
    return new_member


@router.put("/team/{member_id}", response_model=TeamMemberSchema)
def update_team_member(
    member_id: int,
    member_data: TeamMemberUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update a team member (admin only)"""
    member = db.query(TeamMember).filter(TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found")
    
    for key, value in member_data.model_dump().items():
        setattr(member, key, value)
    
    db.commit()
    db.refresh(member)
    return member


@router.delete("/team/{member_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_team_member(
    member_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete a team member (admin only)"""
    member = db.query(TeamMember).filter(TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Team member not found")
    
    db.delete(member)
    db.commit()
    return None


# About Stats Endpoints
@router.get("/stats", response_model=List[AboutStatSchema])
def get_about_stats(db: Session = Depends(get_db)):
    """Get all about stats (public access)"""
    return db.query(AboutStat).all()


@router.post("/stats", response_model=AboutStatSchema, status_code=status.HTTP_201_CREATED)
def create_about_stat(
    stat_data: AboutStatUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Create a new about stat (admin only)"""
    new_stat = AboutStat(**stat_data.model_dump())
    db.add(new_stat)
    db.commit()
    db.refresh(new_stat)
    return new_stat


@router.put("/stats/{stat_id}", response_model=AboutStatSchema)
def update_about_stat(
    stat_id: int,
    stat_data: AboutStatUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Update an about stat (admin only)"""
    stat = db.query(AboutStat).filter(AboutStat.id == stat_id).first()
    if not stat:
        raise HTTPException(status_code=404, detail="Stat not found")
    
    for key, value in stat_data.model_dump().items():
        setattr(stat, key, value)
    
    db.commit()
    db.refresh(stat)
    return stat


@router.delete("/stats/{stat_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_about_stat(
    stat_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_admin)
):
    """Delete an about stat (admin only)"""
    stat = db.query(AboutStat).filter(AboutStat.id == stat_id).first()
    if not stat:
        raise HTTPException(status_code=404, detail="Stat not found")
    
    db.delete(stat)
    db.commit()
    return None
