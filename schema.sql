CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','hospital') NOT NULL DEFAULT 'hospital'
);
-- Insert categories
INSERT INTO categories (name) VALUES 
('Tablets'),
('Ointments'),
('Eye Drops'),
('Syrups');

-- Insert sample products
INSERT INTO products (category_id, name, description, price) VALUES
(1, 'Paracetamol 500mg', 'Used for fever and pain relief', 25.00),
(1, 'Amoxicillin 250mg', 'Antibiotic for infections', 120.00),
(2, 'Skin Ointment', 'For skin allergies and rashes', 75.00),
(3, 'Lubricant Eye Drops', 'Relieves dry eyes', 60.00),
(4, 'Cough Syrup 100ml', 'For dry cough relief', 90.00);

-- Insert admin user (username: admin, password: admin123)
INSERT INTO users (username, password, role) VALUES
('admin', '$2b$10$KIX7mC5sldP/9UFLKnl4POxnh6HjXKX2kf2/ncTnQhY9Gk2F6ybMe', 'admin');

