from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from .config import get_settings
from urllib.parse import urlparse, urlunparse
import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

settings = get_settings()

# Create database engine
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,
    echo=True  # Set to False in production
)

# Create SessionLocal class
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create Base class for models
Base = declarative_base()


# Dependency to get database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_database_if_not_exists():
    """Auto-create PostgreSQL database if it doesn't exist"""
    database_url = settings.DATABASE_URL
    
    # Only works with PostgreSQL
    if not database_url.startswith('postgresql'):
        print("ℹ️ Database auto-creation only supported for PostgreSQL")
        return
    
    # Parse the database URL
    parsed = urlparse(database_url)
    database_name = parsed.path[1:]  # Remove leading '/'
    
    # Create connection URL to postgres database (default database)
    postgres_url = urlunparse((
        parsed.scheme,
        parsed.netloc,
        '/postgres',  # Connect to default postgres database
        parsed.params,
        parsed.query,
        parsed.fragment
    ))
    
    try:
        # Extract connection parameters from URL
        # Format: postgresql://user:password@host:port/database
        conn_params = {
            'host': parsed.hostname,
            'port': parsed.port or 5432,
            'user': parsed.username,
            'password': parsed.password,
            'database': 'postgres'  # Connect to default database
        }
        
        # Connect to PostgreSQL server
        conn = psycopg2.connect(**conn_params)
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cursor = conn.cursor()
        
        # Check if database exists
        cursor.execute(
            "SELECT 1 FROM pg_catalog.pg_database WHERE datname = %s",
            (database_name,)
        )
        exists = cursor.fetchone()
        
        if not exists:
            # Create the database
            cursor.execute(f'CREATE DATABASE "{database_name}"')
            print(f"✅ Database '{database_name}' created successfully")
        else:
            print(f"ℹ️ Database '{database_name}' already exists")
        
        cursor.close()
        conn.close()
        return True
        
    except Exception as e:
        print(f"❌ Error creating database: {e}")
        return False
