"""
Script to seed sample data for testing
Run with: python -m app.seed_data
"""
from app.database import SessionLocal
from app.models import Lead, LeadStatus, LeadSource
from datetime import datetime, timedelta
import random

def seed_data():
    db = SessionLocal()
    
    # Sample names and companies
    names = [
        "John Smith", "Sarah Johnson", "Michael Brown", "Emily Davis",
        "David Wilson", "Jessica Martinez", "Christopher Anderson", "Amanda Taylor",
        "Matthew Thomas", "Ashley Jackson", "Daniel White", "Stephanie Harris",
        "James Martin", "Nicole Thompson", "Robert Garcia", "Michelle Martinez"
    ]
    
    companies = [
        "Acme Corp", "Tech Solutions Inc", "Global Industries", "Digital Ventures",
        "Innovation Labs", "Future Systems", "Smart Solutions", "NextGen Technologies",
        "Cloud Services Co", "Data Analytics Ltd", None, None, None
    ]
    
    sources = [LeadSource.INSTAGRAM, LeadSource.GOOGLE_ADS, LeadSource.JOB_FORM, LeadSource.WEBSITE]
    statuses = [LeadStatus.NEW, LeadStatus.CONTACTED, LeadStatus.CLOSED]
    
    # Email domains
    email_domains = [
        "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", 
        "icloud.com", "protonmail.com", "aol.com", "mail.com",
        "company.com", "business.com", "corp.com"
    ]
    
    # Create sample leads
    for i, name in enumerate(names):
        first_name, last_name = name.split()
        # Mix of email formats
        email_format = random.choice([
            f"{first_name.lower()}.{last_name.lower()}",
            f"{first_name.lower()}{last_name.lower()}",
            f"{first_name.lower()}_{last_name.lower()}",
            f"{first_name[0].lower()}{last_name.lower()}",
            f"{first_name.lower()}{random.randint(10, 99)}"
        ])
        email_domain = random.choice(email_domains)
        email = f"{email_format}@{email_domain}"
        phone = f"+1{random.randint(2000000000, 9999999999)}"
        company = random.choice(companies)
        source = random.choice(sources)
        status = random.choice(statuses)
        
        # Random date within last 30 days
        days_ago = random.randint(0, 30)
        from datetime import timezone
        created_at = datetime.now(timezone.utc) - timedelta(days=days_ago)
        
        lead = Lead(
            name=name,
            email=email,
            phone=phone,
            company=company,
            message=f"Interested in learning more about your services. Lead #{i+1}",
            source=source,
            status=status,
            page_url=f"https://example.com/page{random.randint(1, 5)}",
            referrer=f"https://google.com" if random.random() > 0.5 else None,
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            ip_address=f"192.168.1.{random.randint(1, 255)}",
            created_at=created_at
        )
        
        db.add(lead)
    
    try:
        db.commit()
        print(f"Successfully seeded {len(names)} sample leads!")
    except Exception as e:
        db.rollback()
        print(f"Error seeding data: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()

