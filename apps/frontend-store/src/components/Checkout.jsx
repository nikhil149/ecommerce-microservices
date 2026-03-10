import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectTotalPrice, clearCart } from '../store/cartSlice';
import { selectUser } from '../store/authSlice';
import { orderAPI } from '../services/api';

export default function Checkout() {
    const dispatch = useDispatch();
    const items = useSelector(selectCartItems);
    const totalPrice = useSelector(selectTotalPrice);
    const user = useSelector(selectUser);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (items.length === 0) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-20 text-center">
                <span className="text-5xl block mb-4">📦</span>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Nothing to checkout</h2>
                <Link to="/products" className="text-indigo-600 font-medium hover:underline">
                    ← Browse products
                </Link>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await orderAPI.createOrder({
                customer_name: user?.name || 'Guest',
                items: items.map((i) => ({ productId: i._id, name: i.name, quantity: i.quantity, price: i.price })),
                total: +(totalPrice * 1.08).toFixed(2),
            });
            dispatch(clearCart());
            navigate('/orders?success=true');
        } catch (err) {
            setError(err.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form */}
                <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl border border-red-100">
                            {error}
                        </div>
                    )}

                    {/* Shipping */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">📍 Shipping Address</h3>
                        <div className="space-y-4">
                            <input
                                type="text"
                                required
                                placeholder="Street address"
                                value={form.address}
                                onChange={(e) => setForm({ ...form, address: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    required
                                    placeholder="City"
                                    value={form.city}
                                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                <input
                                    type="text"
                                    required
                                    placeholder="ZIP Code"
                                    value={form.zip}
                                    onChange={(e) => setForm({ ...form, zip: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">💳 Payment</h3>
                        <input
                            type="text"
                            required
                            placeholder="Card number (mock)"
                            value={form.cardNumber}
                            onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <p className="text-xs text-gray-400 mt-2">This is a demo — no real payment processing</p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Placing Order...' : `Place Order — $${(totalPrice * 1.08).toFixed(2)}`}
                    </button>
                </form>

                {/* Order Summary */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit sticky top-24">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                    <div className="space-y-3 mb-4">
                        {items.map((item) => (
                            <div key={item._id} className="flex justify-between text-sm">
                                <span className="text-gray-600">{item.name} × {item.quantity}</span>
                                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Tax</span>
                            <span>${(totalPrice * 0.08).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-200">
                            <span>Total</span>
                            <span>${(totalPrice * 1.08).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
