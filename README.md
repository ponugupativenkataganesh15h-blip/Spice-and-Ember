# 🍽️ Spice & Ember – Full-Stack Restaurant Ordering & Table Reservation System

**Spice & Ember** is a responsive, full-stack restaurant web application designed to streamline digital menu browsing, online food ordering, and table reservations. Built with a lightweight Vanilla HTML/CSS/JavaScript frontend, a **Python (FastAPI)** REST API backend, and a **MySQL** relational database.

---

## ✨ Features

- **Responsive Design & Dark/Light Mode:** Mobile-first layout built with CSS Grid and Flexbox, including a collapsible mobile navigation menu and theme toggling persisted via `localStorage`.
- **Live Menu Search & Multi-Criteria Filtering:** Real-time dish search (`input` events), course category tabs (`Starters`, `Mains`, `Desserts`, `Drinks`), and a **Pure Veg Only** dietary toggle.
- **Persistent Shopping Cart & GST Billing:** Item grouping with `+` / `-` quantity controls, automatic calculation of subtotal, 5% GST, and grand total, stored locally across page reloads.
- **Online Table Reservation:** Validated booking modal capturing guest name, 10-digit phone number, date (preventing past dates), time slot, and party size with instant booking confirmation.
- **RESTful Backend API:** FastAPI endpoints with Pydantic schema validation and CORS support for seamless frontend-backend communication.
- **Relational Database Persistence:** MySQL (`restaurant_db`) stores dynamic menu items, JSON-serialized order records with timestamps, and customer table reservations.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend:** Python 3, FastAPI, Uvicorn, Pydantic
- **Database:** MySQL (`mysql-connector-python`)

---

## 📂 Project Structure

```text
restaurant-website/
├── backend/
│   ├── database.sql       # MySQL schema & seed data
│   ├── main.py            # FastAPI server & REST endpoints
│   └── requirements.txt   # Python dependencies
├── frontend/
│   ├── index.html         # Semantic HTML5 layout & modals
│   ├── css/
│   │   └── style.css      # Styling, CSS variables & responsive rules
│   └── js/
│       └── app.js         # API integration, filters, cart & validation
├── .gitignore
└── README.md
