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


🚀 Getting StartedPrerequisitesPython 3.8+MySQL Server (CLI or Workbench)A modern web browser (VS Code Live Server recommended)1. Clone the RepositoryBashgit clone [https://github.com/ponugupativenkataganesh15h-blip/Spice-and-Ember.git](https://github.com/ponugupativenkataganesh15h-blip/Spice-and-Ember.git)
cd Spice-and-Ember
2. Set Up the MySQL DatabaseOpen your MySQL Command Line Client (or MySQL Workbench) and run:SQLSOURCE backend/database.sql;
Verify the tables and seeded menu items:SQLUSE restaurant_db;
SHOW TABLES;
SELECT id, name, price FROM menu_items;
3. Configure & Run the FastAPI BackendBashcd backend
pip install -r requirements.txt
Update "password": "your_mysql_password" in backend/main.py with your local MySQL root password (do not commit your password to Git).Start the server:Bashuvicorn main:app --reload
The API will run at http://127.0.0.1:8000 (interactive Swagger docs available at http://127.0.0.1:8000/docs).4. Launch the FrontendOpen frontend/index.html in your browser (or right-click index.html in VS Code and select Open with Live Server). The menu will load automatically from your FastAPI backend.🔌 API EndpointsMethodEndpointDescriptionGET/Health check confirming the FastAPI server is runningGET/api/menuFetch all menu items from MySQLPOST/api/ordersSave a customer order (items, subtotal, 5% GST, grand total)POST/api/reservationsStore a new table reservation in MySQL👤 AuthorPonugupati Venkata GaneshGitHub: @ponugupativenkataganesh15h-blip
