from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.deps import get_db
from app.schemas.customer import CustomerCreate
from app.services.customer_service import (
    create_customer,
    get_customers,
    get_customer_by_id,
    update_customer,
    delete_customer
)

# -------------------------
# ROUTER SETUP
# -------------------------
router = APIRouter(prefix="/customer", tags=["Customer"])


# -------------------------
# CREATE CUSTOMER
# -------------------------
@router.post("/")
def add_customer(customer: CustomerCreate, db: Session = Depends(get_db)):
    return create_customer(db, customer)


# -------------------------
# GET ALL CUSTOMERS
# -------------------------
@router.get("/")
def list_customers(db: Session = Depends(get_db)):
    return get_customers(db)


# -------------------------
# GET CUSTOMER BY ID
# -------------------------
@router.get("/{customer_id}")
def get_customer(customer_id: int, db: Session = Depends(get_db)):
    return get_customer_by_id(db, customer_id)


# -------------------------
# UPDATE CUSTOMER
# -------------------------
@router.put("/{customer_id}")
def update_customer_api(customer_id: int, customer: CustomerCreate, db: Session = Depends(get_db)):
    return update_customer(db, customer_id, customer)


# -------------------------
# DELETE CUSTOMER
# -------------------------
@router.delete("/{customer_id}")
def delete_customer_api(customer_id: int, db: Session = Depends(get_db)):
    return delete_customer(db, customer_id)