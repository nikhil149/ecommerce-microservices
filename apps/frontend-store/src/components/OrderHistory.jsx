import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { orderAPI } from '../services/api';

// Mock orders for when the service is unavailable
const MOCK_ORDERS = [
    { id: 1, customer_name: 'Demo User', items: [{ name: 'Wireless Headphones', quantity: 1, price: 79.99 }], total: 86.39, status: 'pending', created_at: '2026-02-18T10:00:00Z' },
    { id: 2, customer_name: 'Demo User', items: [{ name: 'Running Shoes', quantity: 1, price: 129.99 }, { name: 'Yoga Mat', quantity: 2, price: 34.99 }], total: 215.95, status: 'completed', created_at: '2026-02-17T14:30:00Z' },
];

const STATUS_STYLES = {
    pending: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-red-100 text-red-600',
};

export default function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const justOrdered = searchParams.get('success') === 'true';

    useEffect(() => {
        // In a real app, we'd fetch orders for the current user
        Promise.resolve(MOCK_ORDERS)
            .then(setOrders)
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            {justOrdered && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4 mb-8 flex items-center gap-3">
                    <span className="text-2xl">🎉</span>
                    <div>
                        <p className="font-semibold">Order placed successfully!</p>
                        <p className="text-sm">Thank you for your purchase. Your order is being processed.</p>
                    </div>
                </div>
            )}

            <h2 className="text-2xl font-bold text-gray-900 mb-8">My Orders</h2>

            {loading ? (
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                            <div className="h-5 bg-gray-200 rounded w-1/3 mb-3" />
                            <div className="h-4 bg-gray-100 rounded w-1/2" />
                        </div>
                    ))}
                </div>
            ) : orders.length === 0 ? (
                <div className="text-center py-16">
                    <span className="text-5xl block mb-4">📋</span>
                    <p className="text-lg text-gray-500">No orders yet</p>
                    <Link to="/products" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                        Start shopping →
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            {/* Header */}
                            <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-100">
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-mono text-gray-500">Order #{order.id}</span>
                                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${STATUS_STYLES[order.status] || STATUS_STYLES.pending}`}>
                                        {order.status}
                                    </span>
                                </div>
                                <span className="text-sm text-gray-500">
                                    {new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                            </div>

                            {/* Items */}
                            <div className="px-6 py-4">
                                {order.items.map((item, i) => (
                                    <div key={i} className="flex justify-between text-sm py-1.5">
                                        <span className="text-gray-700">{item.name} × {item.quantity}</span>
                                        <span className="text-gray-900 font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                                <div className="border-t border-gray-100 mt-3 pt-3 flex justify-between font-bold text-gray-900">
                                    <span>Total</span>
                                    <span>${order.total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
