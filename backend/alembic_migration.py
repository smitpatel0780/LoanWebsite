"""
Database migration script to fix nullable columns in loan_categories table
Run this script after the database is created to update the schema
"""

from sqlalchemy import create_engine, text
from app.config import settings
import os

def migrate_loan_categories_table():
    """Make color, bg_color, and icon_name columns nullable in loan_categories"""
    
    # Create engine
    engine = create_engine(settings.DATABASE_URL)
    
    with engine.connect() as conn:
        try:
            # Make columns nullable
            print("Making column 'icon_name' nullable...")
            conn.execute(text("ALTER TABLE loan_categories ALTER COLUMN icon_name DROP NOT NULL;"))
            
            print("Making column 'color' nullable...")
            conn.execute(text("ALTER TABLE loan_categories ALTER COLUMN color DROP NOT NULL;"))
            
            print("Making column 'bg_color' nullable...")
            conn.execute(text("ALTER TABLE loan_categories ALTER COLUMN bg_color DROP NOT NULL;"))
            
            print("Making column 'link' nullable...")
            conn.execute(text("ALTER TABLE loan_categories ALTER COLUMN link DROP NOT NULL;"))
            
            conn.commit()
            print("\n✅ Migration completed successfully!")
            print("Columns icon_name, color, bg_color, and link are now nullable.")
            
        except Exception as e:
            conn.rollback()
            print(f"\n❌ Migration failed: {str(e)}")
            print("Please check if the table exists and columns are correct.")
            raise

if __name__ == "__main__":
    print("=" * 60)
    print("Database Migration: Fix loan_categories nullable columns")
    print("=" * 60)
    migrate_loan_categories_table()
