# Setting Up PostgreSQL Database

## Quick Start Options

### Option 1: Use SQLite (Easiest - No Setup Required) ✅

The system is already configured to use SQLite by default. Just run migrations:

```bash
cd backend
alembic upgrade head
```

That's it! The database will be created automatically as `leads.db` in the backend directory.

### Option 2: Use PostgreSQL (For Production)

Follow the steps below to set up PostgreSQL.

---

## Installing PostgreSQL on Windows

### Step 1: Download and Install PostgreSQL

1. **Download PostgreSQL:**
   - Go to: https://www.postgresql.org/download/windows/
   - Click "Download the installer"
   - Download PostgreSQL 15 or 16 (latest stable version)

2. **Run the Installer:**
   - Double-click the downloaded `.exe` file
   - Click "Next" through the setup wizard
   - **Important:** Remember the password you set for the `postgres` superuser
   - Default port is `5432` (keep this unless you have a conflict)
   - Complete the installation

3. **Verify Installation:**
   - PostgreSQL should be running as a Windows service
   - You can check in Services (Win+R → `services.msc` → look for "postgresql")

### Step 2: Create the Database

You have three options to create the database:

#### Method 1: Using pgAdmin (Easiest - GUI)

1. **Open pgAdmin:**
   - Search for "pgAdmin" in Start Menu
   - It should open in your web browser

2. **Connect to Server:**
   - In the left panel, expand "Servers"
   - Click on "PostgreSQL 16" (or your version)
   - Enter your password (the one you set during installation)
   - Click "OK"

3. **Create Database:**
   - Right-click on "Databases" in the left panel
   - Select "Create" → "Database..."
   - In the "Database" field, enter: `leads_db`
   - Click "Save"

#### Method 2: Using SQL Shell (psql) - Command Line

1. **Open SQL Shell:**
   - Search for "SQL Shell (psql)" in Start Menu
   - Or open Command Prompt and navigate to:
     ```bash
     cd "C:\Program Files\PostgreSQL\16\bin"
     psql -U postgres
     ```

2. **Create Database:**
   ```
   Server [localhost]: [Press Enter]
   Database [postgres]: [Press Enter]
   Port [5432]: [Press Enter]
   Username [postgres]: [Press Enter]
   Password for user postgres: [Enter your password]
   
   postgres=# CREATE DATABASE leads_db;
   CREATE DATABASE
   postgres=# \q
   ```

#### Method 3: Using Command Line (Alternative)

```powershell
# Navigate to PostgreSQL bin directory
cd "C:\Program Files\PostgreSQL\16\bin"

# Create database (you'll be prompted for password)
.\createdb.exe -U postgres leads_db
```

### Step 3: Configure Your Application

1. **Update `.env` file:**
   
   Open `backend/.env` and update the `DATABASE_URL`:
   ```
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/leads_db
   ```
   
   **Replace:**
   - `postgres` → Your PostgreSQL username (usually `postgres`)
   - `your_password` → The password you set during PostgreSQL installation
   - `5432` → Your PostgreSQL port (default is 5432)
   - `leads_db` → Your database name

2. **Install PostgreSQL Driver:**
   ```bash
   cd backend
   python -m pip install psycopg2-binary
   ```
   
   **If installation fails:**
   - You may need Visual C++ Build Tools
   - Download from: https://visualstudio.microsoft.com/visual-cpp-build-tools/
   - Install "Desktop development with C++" workload
   - Restart terminal and try again

3. **Run Migrations:**
   ```bash
   alembic upgrade head
   ```

### Step 4: Verify Connection

Test that everything works:

```bash
# Start the server
python run.py

# In another terminal, test the API
# Visit: http://localhost:8000/docs
```

## Troubleshooting

### "Connection refused" or "Could not connect"

- **Check PostgreSQL is running:**
  - Open Services (Win+R → `services.msc`)
  - Find "postgresql-x64-16" (or your version)
  - Right-click → "Start" if it's stopped

### "Authentication failed"

- **Check your password:**
  - Make sure the password in `.env` matches your PostgreSQL password
  - Try resetting the password in pgAdmin if needed

### "Database does not exist"

- **Verify database name:**
  - Open pgAdmin
  - Check if `leads_db` exists in the Databases list
  - If not, create it using Method 1 above

### "psycopg2-binary installation fails"

- **Install Visual C++ Build Tools:**
  - Download: https://visualstudio.microsoft.com/visual-cpp-build-tools/
  - Install "Desktop development with C++"
  - Restart terminal and try again

### "Port 5432 already in use"

- **Check if another PostgreSQL instance is running:**
  - Or change the port in PostgreSQL configuration
  - Update `DATABASE_URL` in `.env` with the new port

## Switching from SQLite to PostgreSQL

If you've been using SQLite and want to switch to PostgreSQL:

1. Follow the installation steps above
2. Update `DATABASE_URL` in `.env` to PostgreSQL connection string
3. Install `psycopg2-binary`
4. Run migrations: `alembic upgrade head`
5. Your data will be migrated (or start fresh)

## Connection String Format

```
postgresql://[username]:[password]@[host]:[port]/[database]
```

**Examples:**
```
# Local PostgreSQL
postgresql://postgres:mypassword@localhost:5432/leads_db

# Remote PostgreSQL
postgresql://user:pass@example.com:5432/leads_db

# With different username
postgresql://myuser:mypass@localhost:5432/leads_db
```

## Need Help?

- PostgreSQL Documentation: https://www.postgresql.org/docs/
- pgAdmin Help: https://www.pgadmin.org/docs/
- SQLAlchemy PostgreSQL: https://docs.sqlalchemy.org/en/20/dialects/postgresql.html


