/**
 * Admin Dashboard API client with JWT auth headers.
 */

const GATEWAY_URL = import.meta.env.VITE_API_GATEWAY || 'http://localhost:3000/api';

const CATALOG_API = `${GATEWAY_URL}`;
const ORDER_API = `${GATEWAY_URL}`;
const IDENTITY_API = `${GATEWAY_URL}/auth`;

function getAuthHeaders() {
    const token = localStorage.getItem('admin_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(url, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...options.headers,
    };
    const res = await fetch(url, { ...options, headers });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
    return data;
}

export const identityAPI = {
    login: (email, password) =>
        request(`${IDENTITY_API}/login`, { method: 'POST', body: JSON.stringify({ email, password }) }),
    getMe: () => request(`${IDENTITY_API}/me`),
    getUsers: () => Promise.resolve([]),
};

export const catalogAPI = {
    getProducts: () => request(`${CATALOG_API}/products`),
    createProduct: (product) =>
        request(`${CATALOG_API}/products`, { method: 'POST', body: JSON.stringify(product) }),
    updateProduct: (id, product) =>
        request(`${CATALOG_API}/products/${id}`, { method: 'PUT', body: JSON.stringify(product) }),
    deleteProduct: (id) =>
        request(`${CATALOG_API}/products/${id}`, { method: 'DELETE' }),
};

export const orderAPI = {
    getOrders: () => request(`${ORDER_API}/orders`).catch(() => []),
    getOrder: (id) => request(`${ORDER_API}/orders/${id}`),
};
