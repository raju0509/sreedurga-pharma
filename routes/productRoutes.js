const express = require('express');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();

// Middleware to check admin authentication
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access denied, token missing' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Only admin can perform this action' });
    }
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: 'Invalid or expired token' });
  }
}

// ✅ Public: Get all products
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT p.id, p.name, p.manufacturer, p.price, p.unit, c.name AS category ' +
      'FROM products p LEFT JOIN categories c ON p.category_id = c.id ' +
      'WHERE p.is_active = 1'
    );
    res.json(rows);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Admin: Add new product
router.post('/', authenticateAdmin, async (req, res) => {
  const { name, manufacturer, category_id, price, unit } = req.body;

  try {
    const [result] = await pool.query(
      'INSERT INTO products (name, manufacturer, category_id, price, unit, is_active) VALUES (?, ?, ?, ?, ?, 1)',
      [name, manufacturer, category_id, price, unit]
    );
    res.json({ id: result.insertId, message: 'Product added successfully' });
  } catch (err) {
    console.error('Error adding product:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Admin: Update product
router.put('/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;
  const { name, manufacturer, category_id, price, unit, is_active } = req.body;

  try {
    await pool.query(
      'UPDATE products SET name=?, manufacturer=?, category_id=?, price=?, unit=?, is_active=? WHERE id=?',
      [name, manufacturer, category_id, price, unit, is_active, id]
    );
    res.json({ message: 'Product updated successfully' });
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Admin: Delete product
router.delete('/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM products WHERE id=?', [id]);
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
// Render EJS page for hospitals
router.get('/view', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT p.id, p.name, p.manufacturer, p.price, p.unit, c.name AS category ' +
      'FROM products p LEFT JOIN categories c ON p.category_id = c.id ' +
      'WHERE p.is_active = 1'
    );
    res.render('products', { products: rows });
  } catch (err) {
    console.error('Error rendering products page:', err);
    res.status(500).send('Server error');
  }
});

