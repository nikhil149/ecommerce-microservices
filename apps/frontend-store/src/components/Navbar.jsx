import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsAuthenticated, selectUser, logout } from '../store/authSlice';
import { selectTotalItems } from '../store/cartSlice';

export default function Navbar() {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const user = useSelector(selectUser);
    const totalItems = useSelector(selectTotalItems);

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-2xl">🛒</span>
                        <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            ShopVerse
                        </span>
                    </Link>

                    {/* Nav Links */}
                    <div className="flex items-center space-x-6">
                        <Link
                            to="/products"
                            className="text-gray-600 hover:text-indigo-600 transition-colors font-medium"
                        >
                            Products
                        </Link>

                        {isAuthenticated && (
                            <Link
                                to="/orders"
                                className="text-gray-600 hover:text-indigo-600 transition-colors font-medium"
                            >
                                My Orders
                            </Link>
                        )}

                        {/* Cart Icon with Badge */}
                        <Link to="/cart" className="relative group">
                            <span className="text-2xl group-hover:scale-110 transition-transform inline-block">
                                🛍️
                            </span>
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                    {totalItems}
                                </span>
                            )}
                        </Link>

                        {/* Auth */}
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-3">
                                <span className="text-sm text-gray-500">
                                    Hi, <span className="font-semibold text-gray-700">{user?.name}</span>
                                </span>
                                <button
                                    onClick={() => dispatch(logout())}
                                    className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <Link
                                    to="/login"
                                    className="text-sm px-4 py-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 transition-colors font-medium"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="text-sm px-4 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors font-medium"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
