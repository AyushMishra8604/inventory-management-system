from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.deps import get_db
from app.schemas.order import OrderCreate
from app.services.order_service import create_order, get_orders, cancel_order

router = APIRouter(prefix="/order", tags=["Order"])


# GET ALL ORDERS
@router.get("/")
def list_orders(db: Session = Depends(get_db)):
    return get_orders(db)


# CREATE ORDER
@router.post("/")
def add_order(order: OrderCreate, db: Session = Depends(get_db)):
    return create_order(db, order)


# DELETE / CANCEL ORDER (NEW FEATURE 🚀)
@router.delete("/{order_id}")
def delete_order(order_id: int, db: Session = Depends(get_db)):
    return cancel_order(db, order_id)