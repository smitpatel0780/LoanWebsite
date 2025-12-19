from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from .config import get_settings
from .database import engine, Base, SessionLocal, create_database_if_not_exists
from .models import user, home, about, credit_card, personal_loan, business_loan, contact, partner
from .routers import auth, home as home_router, about as about_router
from .routers import credit_cards, personal_loans, business_loans, contact as contact_router, partner as partner_router
from .utils.security import get_password_hash

settings = get_settings()

app = FastAPI(
    title="Loan Website Admin API",
    description="FastAPI backend for managing loan website content",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://paisagurufinancecapital.com/","https://www.paisagurufinancecapital.com/"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
import os

os.makedirs("uploads",exist_ok=True)
# Mount static files for uploads
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include routers
app.include_router(auth.router)
app.include_router(home_router.router)
app.include_router(about_router.router)
app.include_router(credit_cards.router)
app.include_router(personal_loans.router)
app.include_router(business_loans.router)
app.include_router(contact_router.router)
app.include_router(partner_router.router)


@app.on_event("startup")
async def startup_event():
    """Auto-create database and tables, initialize with first admin user if needed"""
    # Step 1: Auto-create database if it doesn't exist
    print("🔄 Checking database...")
    if not create_database_if_not_exists():
        print("❌ Failed to create database, startup aborted")
        return
    
    # Step 2: Create all database tables automatically
    try:
        print("🔄 Creating database tables...")
        Base.metadata.create_all(bind=engine)
        print("✅ Database tables created successfully")
    except Exception as e:
        print(f"❌ Error creating database tables: {e}")
        return
    
    # Initialize first admin user if needed
    db = SessionLocal()
    try:
        # Check if any users exist
        from .models.user import User
        user_count = db.query(User).count()
        
        if user_count == 0:
            # Create first admin user
            first_admin = User(
                email=settings.FIRST_ADMIN_EMAIL,
                hashed_password=get_password_hash(settings.FIRST_ADMIN_PASSWORD),
                is_admin=True,
                is_active=True
            )
            db.add(first_admin)
            db.commit()
            print(f"✅ First admin user created: {settings.FIRST_ADMIN_EMAIL}")
        else:
            print(f"✅ Database already initialized with {user_count} user(s)")
    except Exception as e:
        print(f"❌ Error during startup: {e}")
        db.rollback()
    finally:
        db.close()


@app.get("/")
def root():
    """Root endpoint"""
    return {
        "message": "Loan Website Admin API",
        "docs": "/docs",
        "version": "1.0.0"
    }


@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}
