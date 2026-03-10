import { Link } from 'react-router-dom';

export default function HeroSection() {
    return (
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
            {/* Decorative blobs */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-28 text-center">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                    Discover{' '}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-yellow-400">
                        Amazing
                    </span>{' '}
                    Products
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-indigo-100 max-w-2xl mx-auto">
                    Shop the latest trends across electronics, fashion, sports, and more.
                    Fast shipping, easy returns, and unbeatable prices.
                </p>
                <div className="mt-10 flex justify-center gap-4">
                    <Link
                        to="/products"
                        className="px-8 py-3 bg-white text-indigo-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                    >
                        Browse Products
                    </Link>
                    <Link
                        to="/register"
                        className="px-8 py-3 border-2 border-white/30 text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all"
                    >
                        Create Account
                    </Link>
                </div>

                {/* Trust badges */}
                <div className="mt-14 flex justify-center gap-8 text-indigo-200 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-xl">🚚</span> Free Shipping
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xl">🔒</span> Secure Checkout
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xl">↩️</span> Easy Returns
                    </div>
                </div>
            </div>
        </div>
    );
}
