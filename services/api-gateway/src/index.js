/**
 * API Gateway Engine
 * -------------------
 * Routes incoming requests to the appropriate downstream microservice.
 * Enforces authentication (JWTs) before routing to protected paths, and
 * passes user identity via internal headers (X-User-Id, X-User-Role).
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const jwt = require('jsonwebtoken');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-change-me';

// --- Services Configuration ---
// These default to Docker Compose service names + ports.
const SERVICES = {
    catalog: process.env.CATALOG_URL || 'http://localhost:3001',
    order: process.env.ORDER_URL || 'http://localhost:3002',
    identity: process.env.IDENTITY_URL || 'http://localhost:3003',
    cart: process.env.CART_URL || 'http://localhost:3004',
};

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
// Note: Do NOT use express.json() globally here, as it can conflict with http-proxy-middleware
// if it consumes the request body before the proxy can forward it.

// ---------------------------------------------------------------------------
// Authentication & Security Middleware
// ---------------------------------------------------------------------------

/**
 * Validates JWT, sets req.user, and forwards via headers.
 * If requireAuth is false, allows the request to pass even without a token
 * (but parses the token if it exists).
 */
const authenticate = (requireAuth = true) => (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        if (requireAuth) return res.status(401).json({ error: 'Authentication required' });
        return next();
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;

        // Attach user info to headers for downstream services to read
        req.headers['x-user-id'] = decoded.userId;
        req.headers['x-user-email'] = decoded.email;
        req.headers['x-user-role'] = decoded.role;

        // Remove the original auth token header optionally to avoid downstream services
        // parsing it twice if they shouldn't, but here we keep it or just rely on new headers.

        next();
    } catch {
        return res.status(403).json({ error: 'Invalid or expired token' });
    }
};

// --- Custom routing logic for specific paths ---

// 1. Identity Service: login/register don't need auth, /me needs auth.
app.use('/api/auth/me', authenticate(true), createProxyMiddleware({ target: SERVICES.identity, changeOrigin: true, pathRewrite: { '^/api/auth': '' } }));
app.use('/api/auth', createProxyMiddleware({ target: SERVICES.identity, changeOrigin: true, pathRewrite: { '^/api/auth': '' } }));

// 2. Catalog Service: reading products is public, but creating/updating/deleting requires 'admin' role.
// We proxy everything to Catalog, but we parse the token optionally so X-User-Role is set if logged in.
app.use('/api/products', authenticate(false), createProxyMiddleware({ target: SERVICES.catalog, changeOrigin: true, pathRewrite: { '^/api/products': '/products' } }));

// 3. Cart Service: Needs authentication.
app.use('/api/cart', authenticate(true), createProxyMiddleware({ target: SERVICES.cart, changeOrigin: true, pathRewrite: { '^/api/cart': '/cart' } }));

// 4. Order Service: Needs authentication.
app.use('/api/orders', authenticate(true), createProxyMiddleware({ target: SERVICES.order, changeOrigin: true, pathRewrite: { '^/api/orders': '/orders' } }));

// Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'api-gateway' });
});

// Start Gateway
app.listen(PORT, () => {
    console.log(`🛡️  API Gateway running on port ${PORT}`);
    console.log(`Routes mapping:`);
    console.log(`- /api/auth     -> ${SERVICES.identity}`);
    console.log(`- /api/products -> ${SERVICES.catalog}`);
    console.log(`- /api/cart     -> ${SERVICES.cart}`);
    console.log(`- /api/orders   -> ${SERVICES.order}`);
});
