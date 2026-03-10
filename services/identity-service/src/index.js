/**
 * Identity Service
 * ------------------
 * Handles user registration and authentication. Issues JWTs (JSON Web
 * Tokens) so that other services can verify user identity without
 * calling back to this service — a stateless, scalable auth pattern.
 *
 * WHY JWT?
 * JWTs are self-contained tokens that encode user claims. Any service
 * can verify them using the shared secret, eliminating the need for a
 * centralized session store and reducing inter-service coupling.
 *
 * Endpoints:
 *   POST /register   - Create a new user account
 *   POST /login      - Authenticate and receive JWT
 *   GET  /me         - Get current user from JWT (auth required)
 *   GET  /health     - Liveness/readiness probe
 */

require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3003;
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-change-me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

// ---------------------------------------------------------------------------
// PostgreSQL Connection Pool
// ---------------------------------------------------------------------------
const pool = new Pool({
    connectionString:
        process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/identity',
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
async function initDB() {
    const client = await pool.connect();
    try {
        await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'customer' NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
        console.log('✅ Users table ready');
    } finally {
        client.release();
    }
}

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'identity-service' });
});

// ---------------------------------------------------------------------------
// Auth Middleware
// ---------------------------------------------------------------------------

/**
 * Middleware that verifies the JWT from the Authorization header.
 * On success, attaches the decoded payload to req.user.
 */
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Token required' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        return res.status(403).json({ error: 'Invalid or expired token' });
    }
}

// GET /me — get current user from token (used for session validation)
app.get('/me', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, email, name, role, created_at FROM users WHERE id = $1',
            [req.user.userId]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /register — create a new user
app.post('/register', async (req, res) => {
    try {
        const { email, password, name } = req.body;
        if (!email || !password || !name) {
            return res.status(400).json({ error: 'email, password, and name are required' });
        }

        // Hash the password with a cost factor of 10 (good balance of security & speed)
        const passwordHash = await bcrypt.hash(password, 10);

        const role = req.body.role || 'customer';

        const result = await pool.query(
            'INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role, created_at',
            [email, passwordHash, name, role]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        // Unique violation on email → user already exists
        if (err.code === '23505') {
            return res.status(409).json({ error: 'Email already registered' });
        }
        res.status(500).json({ error: err.message });
    }
});

// POST /login — authenticate and return JWT
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'email and password are required' });
        }

        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = result.rows[0];
        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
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
            console.log(`🚀 Identity Service running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Database initialization error:', err.message);
        process.exit(1);
    });
