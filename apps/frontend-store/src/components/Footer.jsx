import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 mt-auto">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 mb-4">
                            <span className="text-2xl">🛒</span>
                            <span className="text-lg font-bold text-white">ShopVerse</span>
                        </Link>
                        <p className="text-sm">
                            Your one-stop shop for amazing products at unbeatable prices.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
                            <li><Link to="/products?category=Electronics" className="hover:text-white transition-colors">Electronics</Link></li>
                            <li><Link to="/products?category=Fashion" className="hover:text-white transition-colors">Fashion</Link></li>
                            <li><Link to="/products?category=Sports" className="hover:text-white transition-colors">Sports</Link></li>
                        </ul>
                    </div>

                    {/* Account */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Account</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                            <li><Link to="/register" className="hover:text-white transition-colors">Register</Link></li>
                            <li><Link to="/orders" className="hover:text-white transition-colors">My Orders</Link></li>
                            <li><Link to="/cart" className="hover:text-white transition-colors">Cart</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Support</h4>
                        <ul className="space-y-2 text-sm">
                            <li><span className="hover:text-white transition-colors cursor-pointer">Help Center</span></li>
                            <li><span className="hover:text-white transition-colors cursor-pointer">Shipping Info</span></li>
                            <li><span className="hover:text-white transition-colors cursor-pointer">Returns</span></li>
                            <li><span className="hover:text-white transition-colors cursor-pointer">Contact Us</span></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
                    © 2026 ShopVerse — Microservices Architecture Demo
                </div>
            </div>
        </footer>
    );
}
