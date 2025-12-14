from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional
from app.models import LeadStatus, LeadSource

class LeadBase(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    message: Optional[str] = None
    source: LeadSource = LeadSource.WEBSITE
    page_url: Optional[str] = None
    referrer: Optional[str] = None

class LeadCreate(LeadBase):
    user_agent: Optional[str] = None
    ip_address: Optional[str] = None

class LeadUpdate(BaseModel):
    status: Optional[LeadStatus] = None
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    message: Optional[str] = None

class LeadResponse(LeadBase):
    id: int
    status: LeadStatus
    user_agent: Optional[str] = None
    ip_address: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class LeadStats(BaseModel):
    total_leads: int
    today_leads: int
    leads_by_source: dict
    leads_by_status: dict

