from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.deps import get_db
from app.schemas.product import ProductCreate
from app.services.product_service import create_product, get_products

router = APIRouter(prefix="/product", tags=["Product"])


@router.post("/")
def add_product(product: ProductCreate, db: Session = Depends(get_db)):
    return create_product(db, product)


@router.get("/")
def list_products(db: Session = Depends(get_db)):
    return get_products(db)