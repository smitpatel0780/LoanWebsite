# FastAPI Backend for Admin Panel

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI app initialization
│   ├── config.py               # Configuration settings
│   ├── database.py             # Database connection
│   ├── models/                 # SQLAlchemy models
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── home.py
│   │   ├── about.py
│   │   ├── credit_card.py
│   │   ├── personal_loan.py
│   │   ├── business_loan.py
│   │   └── contact.py
│   ├── schemas/                # Pydantic schemas
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── home.py
│   │   ├── about.py
│   │   ├── credit_card.py
│   │   ├── personal_loan.py
│   │   ├── business_loan.py
│   │   └── contact.py
│   ├── routers/                # API routes
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── home.py
│   │   ├── about.py
│   │   ├── credit_cards.py
│   │   ├── personal_loans.py
│   │   ├── business_loans.py
│   │   └── contact.py
│   ├── services/               # Business logic
│   │   ├── __init__.py
│   │   ├── auth_service.py
│   │   └── data_service.py
│   └── utils/                  # Utility functions
│       ├── __init__.py
│       ├── security.py
│       └── dependencies.py
├── alembic/                    # Database migrations
├── requirements.txt
└── .env.example
```

## Installation

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment variables
cp .env.example .env

# Run migrations
alembic upgrade head

# Start server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

### Authentication
- POST `/api/auth/login` - Admin login
- POST `/api/auth/register` - Register admin (first time setup)
- GET `/api/auth/me` - Get current user

### Home
- GET `/api/home/loan-categories` - Get all loan categories
- PUT `/api/home/loan-categories/{id}` - Update loan category
- GET `/api/home/why-choose-us` - Get why choose us features
- PUT `/api/home/why-choose-us/{id}` - Update feature
- GET `/api/home/stats` - Get stats
- PUT `/api/home/stats/{id}` - Update stat

### About
- GET `/api/about/values` - Get company values
- PUT `/api/about/values/{id}` - Update value
- GET `/api/about/team` - Get team members
- PUT `/api/about/team/{id}` - Update team member
- GET `/api/about/stats` - Get stats
- PUT `/api/about/stats/{id}` - Update stat

### Credit Cards
- GET `/api/credit-cards` - Get all credit cards
- POST `/api/credit-cards` - Create credit card
- PUT `/api/credit-cards/{id}` - Update credit card
- DELETE `/api/credit-cards/{id}` - Delete credit card
- GET `/api/credit-cards/features` - Get features
- PUT `/api/credit-cards/features` - Update features

### Personal Loans
- GET `/api/personal-loans` - Get all personal loans
- POST `/api/personal-loans` - Create personal loan
- PUT `/api/personal-loans/{id}` - Update personal loan
- DELETE `/api/personal-loans/{id}` - Delete personal loan
- GET `/api/personal-loans/features` - Get features
- PUT `/api/personal-loans/features` - Update features

### Business Loans
- GET `/api/business-loans` - Get all business loans
- POST `/api/business-loans` - Create business loan
- PUT `/api/business-loans/{id}` - Update business loan
- DELETE `/api/business-loans/{id}` - Delete business loan
- GET `/api/business-loans/features` - Get features
- PUT `/api/business-loans/features` - Update features

### Contact
- GET `/api/contact/info` - Get contact info
- PUT `/api/contact/info/{id}` - Update contact info
- GET `/api/contact/branches` - Get branches
- POST `/api/contact/branches` - Create branch
- PUT `/api/contact/branches/{id}` - Update branch
- DELETE `/api/contact/branches/{id}` - Delete branch
- GET `/api/contact/faqs` - Get FAQs
- POST `/api/contact/faqs` - Create FAQ
- PUT `/api/contact/faqs/{id}` - Update FAQ
- DELETE `/api/contact/faqs/{id}` - Delete FAQ

## Features

- ✅ JWT Authentication
- ✅ Role-based access control (Admin only)
- ✅ CORS enabled for frontend
- ✅ SQLAlchemy ORM with PostgreSQL/SQLite
- ✅ Pydantic validation
- ✅ Alembic migrations
- ✅ Environment-based configuration
- ✅ Comprehensive API documentation (Swagger)
