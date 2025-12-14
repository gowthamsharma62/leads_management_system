from fastapi import FastAPI, Depends, HTTPException, Request, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func, or_, desc, asc
from typing import Optional, List
from datetime import datetime, date
from app.database import get_db
from app.models import Lead, LeadStatus, LeadSource
from app.schemas import LeadCreate, LeadResponse, LeadUpdate, LeadStats
import os

app = FastAPI(title="Lead Management System API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Lead Management System API"}

@app.post("/api/webhooks/instagram", response_model=LeadResponse)
def create_instagram_lead(lead: LeadCreate, request: Request, db: Session = Depends(get_db)):
    """Webhook endpoint for Instagram leads"""
    lead_data = lead.model_dump()
    lead_data["source"] = LeadSource.INSTAGRAM
    lead_data["ip_address"] = request.client.host if request.client else None
    lead_data["user_agent"] = request.headers.get("user-agent")
    
    db_lead = Lead(**lead_data)
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

@app.post("/api/webhooks/google-ads", response_model=LeadResponse)
def create_google_ads_lead(lead: LeadCreate, request: Request, db: Session = Depends(get_db)):
    """Webhook endpoint for Google Ads leads"""
    lead_data = lead.model_dump()
    lead_data["source"] = LeadSource.GOOGLE_ADS
    lead_data["ip_address"] = request.client.host if request.client else None
    lead_data["user_agent"] = request.headers.get("user-agent")
    
    db_lead = Lead(**lead_data)
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

@app.post("/api/webhooks/job-form", response_model=LeadResponse)
def create_job_form_lead(lead: LeadCreate, request: Request, db: Session = Depends(get_db)):
    """Webhook endpoint for job form leads"""
    lead_data = lead.model_dump()
    lead_data["source"] = LeadSource.JOB_FORM
    lead_data["ip_address"] = request.client.host if request.client else None
    lead_data["user_agent"] = request.headers.get("user-agent")
    
    db_lead = Lead(**lead_data)
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

@app.post("/api/webhooks/website", response_model=LeadResponse)
def create_website_lead(lead: LeadCreate, request: Request, db: Session = Depends(get_db)):
    """Webhook endpoint for website form leads"""
    lead_data = lead.model_dump()
    lead_data["source"] = LeadSource.WEBSITE
    lead_data["ip_address"] = request.client.host if request.client else None
    lead_data["user_agent"] = request.headers.get("user-agent")
    
    db_lead = Lead(**lead_data)
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

@app.get("/api/leads", response_model=dict)
def get_leads(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    search: Optional[str] = None,
    source: Optional[LeadSource] = None,
    status: Optional[LeadStatus] = None,
    sort_by: str = Query("created_at", regex="^(created_at|name|email|status|source)$"),
    sort_order: str = Query("desc", regex="^(asc|desc)$"),
    db: Session = Depends(get_db)
):
    """Get leads with pagination, search, filters, and sorting"""
    query = db.query(Lead)
    
    # Search filter
    if search:
        search_filter = or_(
            Lead.name.ilike(f"%{search}%"),
            Lead.email.ilike(f"%{search}%"),
            Lead.phone.ilike(f"%{search}%"),
            Lead.company.ilike(f"%{search}%"),
            Lead.message.ilike(f"%{search}%")
        )
        query = query.filter(search_filter)
    
    # Source filter
    if source:
        query = query.filter(Lead.source == source)
    
    # Status filter
    if status:
        query = query.filter(Lead.status == status)
    
    # Get total count before pagination
    total = query.count()
    
    # Sorting
    sort_column = getattr(Lead, sort_by)
    if sort_order == "desc":
        query = query.order_by(desc(sort_column))
    else:
        query = query.order_by(asc(sort_column))
    
    # Pagination
    leads = query.offset(skip).limit(limit).all()
    
    # Convert leads to response format
    leads_data = []
    for lead in leads:
        lead_dict = {
            "id": lead.id,
            "name": lead.name,
            "email": lead.email,
            "phone": lead.phone,
            "company": lead.company,
            "message": lead.message,
            "source": lead.source.value if hasattr(lead.source, 'value') else str(lead.source),
            "status": lead.status.value if hasattr(lead.status, 'value') else str(lead.status),
            "page_url": lead.page_url,
            "referrer": lead.referrer,
            "user_agent": lead.user_agent,
            "ip_address": lead.ip_address,
            "created_at": lead.created_at,
            "updated_at": lead.updated_at
        }
        leads_data.append(lead_dict)
    
    return {
        "total": total,
        "skip": skip,
        "limit": limit,
        "leads": leads_data
    }

@app.get("/api/leads/{lead_id}", response_model=LeadResponse)
def get_lead(lead_id: int, db: Session = Depends(get_db)):
    """Get a single lead by ID"""
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead

@app.patch("/api/leads/{lead_id}", response_model=LeadResponse)
def update_lead(lead_id: int, lead_update: LeadUpdate, db: Session = Depends(get_db)):
    """Update a lead"""
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    update_data = lead_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(lead, field, value)
    
    lead.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(lead)
    return lead

@app.delete("/api/leads/{lead_id}")
def delete_lead(lead_id: int, db: Session = Depends(get_db)):
    """Delete a lead"""
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    db.delete(lead)
    db.commit()
    return {"message": "Lead deleted successfully"}

@app.get("/api/stats", response_model=LeadStats)
def get_stats(db: Session = Depends(get_db)):
    """Get lead statistics"""
    # Total leads
    total_leads = db.query(Lead).count()
    
    # Today's leads
    today = date.today()
    today_leads = db.query(Lead).filter(func.date(Lead.created_at) == today).count()
    
    # Leads by source
    leads_by_source = {}
    for source in LeadSource:
        count = db.query(Lead).filter(Lead.source == source).count()
        leads_by_source[source.value] = count
    
    # Leads by status
    leads_by_status = {}
    for status in LeadStatus:
        count = db.query(Lead).filter(Lead.status == status).count()
        leads_by_status[status.value] = count
    
    return LeadStats(
        total_leads=total_leads,
        today_leads=today_leads,
        leads_by_source=leads_by_source,
        leads_by_status=leads_by_status
    )

