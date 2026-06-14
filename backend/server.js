const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
  user: 'postgres',
  password: 'postgres',
  host: 'localhost',
  port: 5432,
  database: 'shadowstore'
});

pool.on('error', (err) => {
  console.error('Database connection error:', err);
});

app.get('/api/products', async (req, res) => {
  try {
    const { category } = req.query;
    
    let query = 'SELECT * FROM products ORDER BY created_at DESC';
    let values = [];

    if (category) {
      query = 'SELECT * FROM products WHERE category = $1 ORDER BY created_at DESC';
      values = [category];
    }

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (error) {
    console.error('Error getting products:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const {
      name,
      price,
      category,
      description,
      image_url,
      condition,
      previous_owner,
      kali_linux,
      kali_nethunter,
      bootloader_unlocked,
      openwrt_support
    } = req.body


    const query = `
      INSERT INTO products (
        name,
        price,
        category,
        description,
        image_url,
        condition,
        previous_owner,
        kali_linux,
        kali_nethunter,
        bootloader_unlocked,
        openwrt_support
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING id, name, price, category, created_at
    `

    const result = await pool.query(query, [
      name.trim(),
      price,
      category,
      description || null,
      image_url || null,
      condition || null,
      previous_owner || null,
      category === 'laptop' ? kali_linux : false,
      category === 'phone' ? kali_nethunter : false,
      category === 'phone' ? bootloader_unlocked : false,
      category === 'router' ? openwrt_support : false
    ])

    res.status(201).json({
      message: 'Product successfully added',
      product: result.rows[0]
    })
  } catch (error) {
    console.error('Error adding product:', error)
    res.status(500).json({
      message: 'Server error when adding a product'
    })
  }
});


app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error getting product:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { product_id, product_name, price, wallet_address } = req.body;

    if (!product_id || !product_name || !price || !wallet_address) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const result = await pool.query(
      'INSERT INTO orders (product_id, product_name, price, wallet_address) VALUES ($1, $2, $3, $4) RETURNING *',
      [product_id, product_name, price, wallet_address]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM orders ORDER BY order_date DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error getting orders:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM orders WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order deleted', order: result.rows[0] });
  } catch (error) {
    console.error('Error deleting order:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted', product: result.rows[0] });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { price, condition, description } = req.body;

    if (!price && !condition && !description) {
      return res.status(400).json({ error: 'Specify at least one field to update' });
    }

    let query = 'UPDATE products SET ';
    let values = [];
    let paramCount = 1;

    if (price !== undefined) {
      query += `price = $${paramCount}, `;
      values.push(price);
      paramCount++;
    }
    if (condition) {
      query += `condition = $${paramCount}, `;
      values.push(condition);
      paramCount++;
    }
    if (description) {
      query += `description = $${paramCount}, `;
      values.push(description);
      paramCount++;
    }

    query = query.slice(0, -2);
    query += ` WHERE id = $${paramCount} RETURNING *`;
    values.push(id);

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Shadowstore backend started on http://localhost:${PORT}`);
  console.log('Connected to PostgreSQL');
});
