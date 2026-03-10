/**
 * Order Service
 * ---------------
 * Manages customer orders. Uses PostgreSQL for transactional integrity —
 * orders involve financial data and must be ACID-compliant, making a
 * relational database the right choice over a document store.
 *
 * Endpoints:
 *   POST /orders       - Create a new order
 *   GET  /orders/:id   - Retrieve an order by ID
 *   GET  /health       - Liveness/readiness probe
 */

require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3002;
const CATALOG_URL = process.env.CATALOG_URL || 'http://localhost:3001';

// ---------------------------------------------------------------------------
// PostgreSQL Connection Pool
// ---------------------------------------------------------------------------
// A connection pool is used instead of single connections so that the
// service can handle concurrent requests efficiently without exhausting
// database connections.
const pool = new Pool({
    connectionString:
        process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/orders',
});

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// ---------------------------------------------------------------------------
// Database Initialization
// ---------------------------------------------------------------------------
// Auto-create the orders table on startup. In production you'd use a
// migration tool (e.g., Flyway, knex migrations), but for this scaffold
// we keep it simple.
async function initDB() {
    const client = await pool.connect();
    try {
        await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INTEGER,
        customer_name VARCHAR(255) NOT NULL,
        items JSONB NOT NULL DEFAULT '[]',
        total NUMERIC(10,2) NOT NULL DEFAULT 0,
        status VARCHAR(50) NOT NULL DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
        try {
            await client.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS user_id INTEGER;`);
        } catch (e) {
            // ignore if exists
        }
        console.log('✅ Orders table ready');
    } finally {
        client.release();
    }
}

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'order-service' });
});

// POST /orders — create a new order
app.post('/orders', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        const role = req.headers['x-user-role'];
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const { customer_name, items } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'Order must contain items' });
        }

        // 1. Validate prices and availability with Catalog Service
        let calculatedTotal = 0;
        try {
            const catalogRes = await axios.get(`${CATALOG_URL}/products`);
            const allProducts = catalogRes.data;

            for (const item of items) {
                const product = allProducts.find((p) => String(p._id) === String(item.productId));
                if (!product) {
                    return res.status(400).json({ error: `Product ${item.name} not found in catalog` });
                }
                if (!product.inStock) {
                    return res.status(400).json({ error: `Product ${product.name} is out of stock` });
                }
                // Use catalog's source of truth for price, ignoring what frontend sent
                calculatedTotal += product.price * item.quantity;
            }
        } catch (catalogErr) {
            console.error('Catalog verification failed:', catalogErr.message);
            return res.status(503).json({ error: 'Could not verify products right now' });
        }

        // Include simple 8% tax as the frontend did
        const finalTotal = calculatedTotal * 1.08;

        const result = await pool.query(
            'INSERT INTO orders (user_id, customer_name, items, total) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, customer_name, JSON.stringify(items || []), finalTotal]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET /orders/:id — retrieve a single order
app.get('/orders/:id', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        const role = req.headers['x-user-role'];
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const result = await pool.query('SELECT * FROM orders WHERE id = $1', [
            req.params.id,
        ]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        const order = result.rows[0];
        if (role !== 'admin' && String(order.user_id) !== String(userId)) {
            return res.status(403).json({ error: 'Access denied' });
        }

        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /orders — get logged in user's orders (for frontend)
app.get('/orders', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const result = await pool.query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------------------------------------------------------------------------
// Start Server
// ---------------------------------------------------------------------------
initDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`🚀 Order Service running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Database initialization error:', err.message);
        process.exit(1);
    });
