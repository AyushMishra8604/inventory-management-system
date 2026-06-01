from fastapi import HTTPException
from app.models.order import Order
from app.models.product import Product


# -------------------------
# CREATE ORDER (STOCK SYSTEM)
# -------------------------
def create_order(db, data):

    product = db.query(Product).filter(Product.id == data.product_id).first()

    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    if product.stock < data.quantity:
        raise HTTPException(
            status_code=400,
            detail=f"Not enough stock. Available: {product.stock}"
        )

    # reduce stock
    product.stock -= data.quantity

    # create order
    order = Order(
        customer_id=data.customer_id,
        product_id=data.product_id,
        quantity=data.quantity,
        total_price=product.price * data.quantity
    )

    db.add(order)
    db.commit()
    db.refresh(order)

    return order


# -------------------------
# GET ALL ORDERS
# -------------------------
def get_orders(db):
    return db.query(Order).all()


# -------------------------
# CANCEL ORDER (RESTORE STOCK)
# -------------------------
def cancel_order(db, order_id: int):

    order = db.query(Order).filter(Order.id == order_id).first()

    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    product = db.query(Product).filter(Product.id == order.product_id).first()

    if product:
        product.stock += order.quantity

    db.delete(order)
    db.commit()

    return {"message": "Order cancelled successfully"}