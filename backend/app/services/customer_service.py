from app.models.customer import Customer

# -------------------------
# CREATE CUSTOMER
# -------------------------
def create_customer(db, customer_data):
    new_customer = Customer(
        name=customer_data.name,
        email=customer_data.email
    )
    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)
    return new_customer


# -------------------------
# GET ALL CUSTOMERS
# -------------------------
def get_customers(db):
    return db.query(Customer).all()


# -------------------------
# GET SINGLE CUSTOMER
# -------------------------
def get_customer_by_id(db, customer_id: int):
    return db.query(Customer).filter(Customer.id == customer_id).first()


# -------------------------
# UPDATE CUSTOMER
# -------------------------
def update_customer(db, customer_id: int, data):
    customer = db.query(Customer).filter(Customer.id == customer_id).first()

    if not customer:
        return None

    customer.name = data.name
    customer.email = data.email

    db.commit()
    db.refresh(customer)
    return customer


# -------------------------
# DELETE CUSTOMER
# -------------------------
def delete_customer(db, customer_id: int):
    customer = db.query(Customer).filter(Customer.id == customer_id).first()

    if not customer:
        return {"message": "Customer not found"}

    db.delete(customer)
    db.commit()

    return {"message": "Customer deleted successfully"}