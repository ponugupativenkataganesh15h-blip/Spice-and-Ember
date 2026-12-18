import json
from typing import List
import mysql.connector
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Spice & Ember API")

# Enable CORS so the Vanilla JS frontend can talk to FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "my_password",
    "database": "restaurant_db",
}

def get_db_connection():
    return mysql.connector.connect(**DB_CONFIG)

# Pydantic Schemas for Request Validation
class OrderItem(BaseModel):
    id: int
    name: str
    price: int
    qty: int

class OrderCreate(BaseModel):
    items: List[OrderItem]
    subtotal: int
    tax: int
    grand_total: int

class ReservationCreate(BaseModel):
    guest_name: str
    guest_phone: str
    booking_date: str
    time_slot: str
    guest_count: int

@app.get("/")
def root():
    return {"status": "Spice & Ember FastAPI Backend Running"}

@app.get("/api/menu")
def get_menu():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT id, name, category, price, is_veg AS isVeg, 
               description AS `desc`, image_url AS image 
        FROM menu_items
    """)
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    # Convert MySQL 1/0 tinyint to Python boolean
    for row in rows:
        row["isVeg"] = bool(row["isVeg"])
    return rows

@app.post("/api/orders")
def create_order(order: OrderCreate):
    if not order.items:
        raise HTTPException(status_code=400, detail="Cart cannot be empty")
    conn = get_db_connection()
    cursor = conn.cursor()
    items_serialized = json.dumps([item.model_dump() for item in order.items])
    cursor.execute(
        """
        INSERT INTO orders (items_json, subtotal, tax, grand_total)
        VALUES (%s, %s, %s, %s)
        """,
        (items_serialized, order.subtotal, order.tax, order.grand_total),
    )
    conn.commit()
    order_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return {"message": "Order saved to database", "order_id": order_id}

@app.post("/api/reservations")
def create_reservation(res: ReservationCreate):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO reservations (guest_name, guest_phone, booking_date, time_slot, guest_count)
        VALUES (%s, %s, %s, %s, %s)
        """,
        (res.guest_name, res.guest_phone, res.booking_date, res.time_slot, res.guest_count),
    )
    conn.commit()
    booking_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return {"message": "Table reserved", "booking_id": booking_id}