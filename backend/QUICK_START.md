# Quick Start Guide - Windows

## ✅ Installation Complete!

All packages have been installed successfully. The system is now configured to use **SQLite** (no PostgreSQL needed for development).

## Next Steps

### 1. Verify Installation

The database has been created and migrations have been run. You should see a `leads.db` file in the `backend` directory.

### 2. Start the Backend Server

```bash
# Make sure you're in the backend directory
cd backend

# Start the server
python run.py
# Or: uvicorn app.main:app --reload --port 8000
```

The API will be available at: `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

### 3. Start the Frontend (in a new terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (if not done yet)
npm install

# Start the development server
npm run dev
```

The frontend will be available at: `http://localhost:3000`

## Configuration

The `.env` file has been created with SQLite configuration:
```
DATABASE_URL=sqlite:///./leads.db
```

## Testing the API

You can test the webhook endpoints:

```powershell
# Test Instagram webhook
Invoke-RestMethod -Uri "http://localhost:8000/api/webhooks/instagram" -Method POST -ContentType "application/json" -Body '{"name":"John Doe","email":"john@example.com","phone":"+1234567890","message":"Test lead"}'

# Get all leads
Invoke-RestMethod -Uri "http://localhost:8000/api/leads" -Method GET

# Get statistics
Invoke-RestMethod -Uri "http://localhost:8000/api/stats" -Method GET
```

## Switching to PostgreSQL (Optional)

If you want to use PostgreSQL later:

1. Install PostgreSQL from https://www.postgresql.org/download/windows/
2. Install Visual C++ Build Tools: https://visualstudio.microsoft.com/visual-cpp-build-tools/
3. Install psycopg2-binary:
   ```bash
   python -m pip install psycopg2-binary
   ```
4. Update `.env`:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/leads_db
   ```
5. Run migrations again:
   ```bash
   alembic upgrade head
   ```

## Troubleshooting

- **Port already in use**: Change the port in `run.py` or use `--port 8001`
- **Database locked**: Make sure only one instance of the server is running
- **Frontend can't connect**: Check that backend is running on port 8000

## Success! 🎉

Your Lead Management System is ready to use!


