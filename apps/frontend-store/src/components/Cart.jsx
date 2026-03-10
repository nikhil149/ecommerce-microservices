import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectTotalItems, selectTotalPrice, clearCart } from '../store/cartSlice';
import { selectIsAuthenticated } from '../store/authSlice';
import CartItem from './CartItem';

export default function Cart() {
    const dispatch = useDispatch();
    const items = useSelector(selectCartItems);
    const totalItems = useSelector(selectTotalItems);
    const totalPrice = useSelector(selectTotalPrice);
    const isAuthenticated = useSelector(selectIsAuthenticated);

    if (items.length === 0) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-20 text-center">
                <span className="text-6xl block mb-4">🛒</span>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
                <Link
                    to="/products"
                    className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
                >
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                    Shopping Cart <span className="text-gray-400 text-lg font-normal">({totalItems} items)</span>
                </h2>
                <button
                    onClick={() => dispatch(clearCart())}
                    className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
                >
                    Clear Cart
                </button>
            </div>

            {/* Cart Items */}
            <div className="space-y-3 mb-8">
                {items.map((item) => (
                    <CartItem key={item._id} item={item} />
                ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                        <span>Subtotal ({totalItems} items)</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Shipping</span>
                        <span className="text-emerald-600 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Tax (estimated)</span>
                        <span>${(totalPrice * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
                        <span>Total</span>
                        <span>${(totalPrice * 1.08).toFixed(2)}</span>
                    </div>
                </div>

                <Link
                    to={isAuthenticated ? '/checkout' : '/login?redirect=/checkout'}
                    className="block w-full mt-6 py-3 bg-indigo-600 text-white text-center rounded-xl font-semibold hover:bg-indigo-700 hover:shadow-lg transition-all"
                >
                    {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
                </Link>

                <Link
                    to="/products"
                    className="block w-full mt-3 py-3 text-center text-indigo-600 font-medium hover:underline"
                >
                    ← Continue Shopping
                </Link>
            </div>
        </div>
    );
}
