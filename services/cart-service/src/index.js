/**
 * Cart Service
 * ---------------
 * Manages ephemeral shopping cart data. Uses Redis as the backing store.
 *
 * WHY REDIS?
 * Shopping carts are temporary, session-scoped data that benefit from
 * Redis's sub-millisecond read/write latency. Redis also supports
 * automatic key expiry (TTL), so abandoned carts clean themselves up
 * without extra code. This keeps the relational databases focused on
 * persistent, transactional data (orders, users).
 *
 * Endpoints:
 *   POST   /cart            - Add/update items in a user's cart
 *   GET    /cart/:userId    - Retrieve a user's cart
 *   DELETE /cart/:userId    - Clear a user's cart
 *   GET    /health          - Liveness/readiness probe
 */

require('dotenv').config();
const express = require('express');
const Redis = require('ioredis');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3004;
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const CART_TTL = parseInt(process.env.CART_TTL || '86400', 10); // 24 hours

// ---------------------------------------------------------------------------
// Redis Client
// ---------------------------------------------------------------------------
const redis = new Redis(REDIS_URL);

redis.on('connect', () => console.log('✅ Connected to Redis'));
redis.on('error', (err) => console.error('❌ Redis error:', err.message));

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Helper: generate a Redis key for a user's cart
const cartKey = (userId) => `cart:${userId}`;

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'cart-service' });
});

// POST /cart — set/update a user's cart contents
app.post('/cart', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        const { items } = req.body;
        if (!userId || !items) {
            return res.status(400).json({ error: 'userId header and items are required' });
        }

        await redis.set(cartKey(userId), JSON.stringify(items), 'EX', CART_TTL);
        res.json({ userId, items });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /cart — retrieve a user's cart
app.get('/cart', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const data = await redis.get(cartKey(userId));
        if (!data) {
            return res.json({ userId, items: [] });
        }
        res.json({ userId, items: JSON.parse(data) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE /cart — clear a user's cart
app.delete('/cart', async (req, res) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        await redis.del(cartKey(userId));
        res.json({ message: 'Cart cleared' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------------------------------------------------------------------------
// Start Server
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
    console.log(`🚀 Cart Service running on port ${PORT}`);
});
