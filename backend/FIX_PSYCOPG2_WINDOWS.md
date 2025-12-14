# Fixing psycopg2-binary Installation Error on Windows

## Error: "Failed to build 'psycopg2-binary'"

This error occurs because `psycopg2-binary` requires compilation on Windows, which needs Visual C++ Build Tools.

## Solution 1: Install Visual C++ Build Tools (Recommended for PostgreSQL)

1. **Download Visual Studio Build Tools:**
   - Go to: https://visualstudio.microsoft.com/visual-cpp-build-tools/
   - Download "Build Tools for Visual Studio"

2. **Install with C++ components:**
   - Run the installer
   - Select "Desktop development with C++" workload
   - Click "Install"

3. **Restart your terminal and try again:**
   ```bash
   python -m pip install -r requirements.txt
   ```

## Solution 2: Use Pre-built Wheel (Easier)

Try installing from a pre-built wheel:

```bash
# Upgrade pip first
python -m pip install --upgrade pip

# Install psycopg2-binary with pre-built wheel
python -m pip install psycopg2-binary --only-binary :all:

# Then install other requirements
python -m pip install -r requirements.txt
```

## Solution 3: Use SQLite for Development (No Installation Needed)

If you just want to test the application without PostgreSQL:

1. **Update `backend/.env` file:**
   ```
   DATABASE_URL=sqlite:///./leads.db
   ```

2. **Update `backend/app/database.py`** to support SQLite:
   ```python
   DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./leads.db")
   
   # For SQLite, use different engine settings
   if DATABASE_URL.startswith("sqlite"):
       engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
   else:
       engine = create_engine(DATABASE_URL)
   ```

3. **Install requirements without psycopg2:**
   ```bash
   python -m pip install fastapi uvicorn sqlalchemy pydantic pydantic-settings python-dotenv alembic python-multipart
   ```

4. **Run migrations:**
   ```bash
   alembic upgrade head
   ```

## Solution 4: Use Alternative PostgreSQL Driver

Try using `asyncpg` or `psycopg` (newer version):

```bash
# Remove psycopg2-binary from requirements.txt temporarily
# Install alternative:
python -m pip install psycopg[binary]
```

Then update your database connection accordingly.

## Solution 5: Install PostgreSQL First

If you have PostgreSQL installed, you can use the non-binary version:

```bash
# Install PostgreSQL from: https://www.postgresql.org/download/windows/
# Then install psycopg2 (not binary):
python -m pip install psycopg2
```

## Quick Test: Check if it's a Python Version Issue

If you're using Python 3.12+, try:

```bash
# Install specific version that has pre-built wheels
python -m pip install psycopg2-binary==2.9.9 --no-cache-dir
```

## Recommended Approach for Development

For quick development and testing, **Solution 3 (SQLite)** is the easiest:
- No additional software needed
- Works immediately
- Can switch to PostgreSQL later for production

For production, use **Solution 1** (Visual C++ Build Tools) or **Solution 5** (PostgreSQL with psycopg2).


