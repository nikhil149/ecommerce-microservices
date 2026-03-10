/**
 * Centralized API client for all backend microservices.
 * Base URLs are configurable via Vite env vars for different environments.
 */

const GATEWAY_URL = import.meta.env.VITE_API_GATEWAY || 'http://localhost:3000/api';

const CATALOG_API = `${GATEWAY_URL}`;
const ORDER_API = `${GATEWAY_URL}`;
const IDENTITY_API = `${GATEWAY_URL}/auth`;
const CART_API = `${GATEWAY_URL}`;

// ---------------------------------------------------------------------------
// Helper — wraps fetch with JSON parsing and error handling
// ---------------------------------------------------------------------------
async function request(url, options = {}) {
    const token = localStorage.getItem('token');
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(url, { ...options, headers });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
    return data;
}

// ---------------------------------------------------------------------------
// Catalog Service
// ---------------------------------------------------------------------------
export const catalogAPI = {
    getProducts: () => request(`${CATALOG_API}/products`),
    getProduct: (id) => request(`${CATALOG_API}/products/${id}`),
    createProduct: (product) =>
        request(`${CATALOG_API}/products`, {
            method: 'POST',
            body: JSON.stringify(product),
        }),
};

// ---------------------------------------------------------------------------
// Order Service
// ---------------------------------------------------------------------------
export const orderAPI = {
    createOrder: (order) =>
        request(`${ORDER_API}/orders`, {
            method: 'POST',
            body: JSON.stringify(order),
        }),
    getOrder: (id) => request(`${ORDER_API}/orders/${id}`),
};

// ---------------------------------------------------------------------------
// Identity Service
// ---------------------------------------------------------------------------
export const identityAPI = {
    register: (userData) =>
        request(`${IDENTITY_API}/register`, {
            method: 'POST',
            body: JSON.stringify(userData),
        }),
    login: (credentials) =>
        request(`${IDENTITY_API}/login`, {
            method: 'POST',
            body: JSON.stringify(credentials),
        }),
};

// ---------------------------------------------------------------------------
// Cart Service
// ---------------------------------------------------------------------------
export const cartAPI = {
    getCart: () => request(`${CART_API}/cart`),
    setCart: (items) =>
        request(`${CART_API}/cart`, {
            method: 'POST',
            body: JSON.stringify({ items }),
        }),
    clearCart: () =>
        request(`${CART_API}/cart`, { method: 'DELETE' }),
};
