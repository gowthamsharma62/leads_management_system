from sqlalchemy import Column, Integer, String, DateTime, Enum as SQLEnum
from sqlalchemy.sql import func
from app.database import Base
import enum

class LeadStatus(str, enum.Enum):
    NEW = "New"
    CONTACTED = "Contacted"
    CLOSED = "Closed"

class LeadSource(str, enum.Enum):
    INSTAGRAM = "Instagram"
    GOOGLE_ADS = "Google Ads"
    JOB_FORM = "Job Form"
    WEBSITE = "Website"

class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False, index=True)
    phone = Column(String, nullable=True)
    company = Column(String, nullable=True)
    message = Column(String, nullable=True)
    source = Column(SQLEnum(LeadSource), nullable=False, default=LeadSource.WEBSITE)
    status = Column(SQLEnum(LeadStatus), nullable=False, default=LeadStatus.NEW)
    page_url = Column(String, nullable=True)
    referrer = Column(String, nullable=True)
    user_agent = Column(String, nullable=True)
    ip_address = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

