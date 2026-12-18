CREATE DATABASE IF NOT EXISTS restaurant_db;
USE restaurant_db;

-- 1. Menu Items Table
CREATE TABLE IF NOT EXISTS menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price INT NOT NULL,
    is_veg BOOLEAN DEFAULT TRUE,
    description TEXT,
    image_url TEXT
);

-- 2. Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    items_json JSON NOT NULL,
    subtotal INT NOT NULL,
    tax INT NOT NULL,
    grand_total INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Table Reservations Table
CREATE TABLE IF NOT EXISTS reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    guest_name VARCHAR(100) NOT NULL,
    guest_phone VARCHAR(15) NOT NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(30) NOT NULL,
    guest_count INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Menu Items
INSERT INTO menu_items (name, category, price, is_veg, description, image_url) VALUES
('Crispy Paneer Tikka', 'starters', 240, TRUE, 'Char-grilled cottage cheese cubes marinated in spiced hung curd and mint.', 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80'),
('Peri-Peri Chicken Wings', 'starters', 280, FALSE, 'Crispy oven-roasted wings tossed in smoky bird\'s eye chili glaze.', 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80'),
('Garlic Herb Bruschetta', 'starters', 180, TRUE, 'Toasted sourdough topped with vine-ripened tomatoes, basil, and balsamic.', 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=600&q=80'),
('Smoked Butter Chicken', 'mains', 360, FALSE, 'Velvety tomato-fenugreek gravy served with two buttered garlic naans.', 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80'),
('Wood-Fired Margherita', 'mains', 320, TRUE, 'Hand-stretched crust with San Marzano sauce, fresh mozzarella, and olive oil.', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80'),
('Truffle Mushroom Risotto', 'mains', 390, TRUE, 'Creamy Arborio rice slow-cooked with wild mushrooms, parmesan, and truffle oil.', 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80'),
('Molten Chocolate Lava Cake', 'desserts', 190, TRUE, 'Warm dark chocolate cake with a gooey center and vanilla bean ice cream.', 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80'),
('Mango Mint Cooler', 'drinks', 120, TRUE, 'Chilled Alphonso mango puree muddled with fresh garden mint and lime.', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80'),
('Cold Brew Espresso Tonic', 'drinks', 150, TRUE, '18-hour steeped arabica coffee layered over sparkling tonic.', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80');