# Lead Management System - Backend

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Initialize database:
```bash
# Create database first
# Then run migrations
alembic upgrade head
```

4. Run the server:
```bash
uvicorn app.main:app --reload --port 8000
```

## API Endpoints

### Webhooks
- `POST /api/webhooks/instagram` - Instagram lead capture
- `POST /api/webhooks/google-ads` - Google Ads lead capture
- `POST /api/webhooks/job-form` - Job form lead capture
- `POST /api/webhooks/website` - Website form lead capture

### Leads
- `GET /api/leads` - Get all leads (with pagination, search, filters)
- `GET /api/leads/{id}` - Get single lead
- `PATCH /api/leads/{id}` - Update lead
- `DELETE /api/leads/{id}` - Delete lead

### Statistics
- `GET /api/stats` - Get lead statistics

