from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import customer, product, order
from app.database.connection import engine
from app.database.base import Base

app = FastAPI()

# ✅ CORS (STRICT FIX)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# routers
app.include_router(customer.router)
app.include_router(product.router)
app.include_router(order.router)

# DB INIT SAFE
@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)