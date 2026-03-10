import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { catalogAPI } from '../services/api';
import { addItem } from '../store/cartSlice';

const MOCK_PRODUCTS = {
    '1': { _id: '1', name: 'Wireless Headphones', description: 'Premium noise-cancelling headphones with 30-hour battery life. Features active noise cancellation, Bluetooth 5.3, and multipoint connection for seamless switching between devices.', price: 79.99, category: 'Electronics', inStock: true },
    '2': { _id: '2', name: 'Organic Coffee Beans', description: 'Single-origin Arabica beans freshly roasted and packed. Medium roast profile with notes of chocolate and citrus. Fair-trade certified.', price: 14.99, category: 'Food', inStock: true },
    '3': { _id: '3', name: 'Running Shoes', description: 'Lightweight performance shoes with responsive ZoomX foam cushioning. Engineered mesh upper for breathability. Ideal for road running.', price: 129.99, category: 'Sports', inStock: true },
};

export default function ProductDetail() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        catalogAPI
            .getProduct(id)
            .then(setProduct)
            .catch(() => setProduct(MOCK_PRODUCTS[id] || MOCK_PRODUCTS['1']))
            .finally(() => setLoading(false));
    }, [id]);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) dispatch(addItem(product));
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto px-4 py-12 animate-pulse">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="h-80 bg-gray-200 rounded-2xl" />
                    <div className="space-y-4">
                        <div className="h-8 bg-gray-200 rounded w-3/4" />
                        <div className="h-5 bg-gray-100 rounded w-1/4" />
                        <div className="h-20 bg-gray-100 rounded" />
                        <div className="h-10 bg-gray-200 rounded-xl w-1/2" />
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-20 text-gray-500">
                <span className="text-5xl block mb-4">😕</span>
                <p className="text-lg">Product not found</p>
                <Link to="/products" className="text-indigo-600 hover:underline mt-2 inline-block">
                    ← Back to products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-12">
            {/* Breadcrumb */}
            <nav className="text-sm text-gray-500 mb-8">
                <Link to="/" className="hover:text-indigo-600">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/products" className="hover:text-indigo-600">Products</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900 font-medium">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Image */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl h-80 md:h-96 flex items-center justify-center text-8xl shadow-inner">
                    {product.category === 'Electronics' ? '🎧' : product.category === 'Food' ? '☕' : product.category === 'Sports' ? '👟' : '🛍️'}
                </div>

                {/* Details */}
                <div>
                    <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full mb-3">
                        {product.category}
                    </span>
                    <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

                    <div className="flex items-center gap-3 mt-4">
                        <span className="text-3xl font-bold text-indigo-600">${product.price.toFixed(2)}</span>
                        <span
                            className={`text-xs px-3 py-1 rounded-full font-medium ${product.inStock ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'
                                }`}
                        >
                            {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                        </span>
                    </div>

                    <p className="text-gray-600 mt-6 leading-relaxed">
                        {product.description || 'No description available for this product.'}
                    </p>

                    {/* Quantity + Add to Cart */}
                    {product.inStock && (
                        <div className="mt-8 space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-600 font-medium">Quantity:</span>
                                <div className="flex items-center border border-gray-200 rounded-lg">
                                    <button
                                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                        className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors"
                                    >
                                        −
                                    </button>
                                    <span className="px-4 py-1.5 border-x border-gray-200 font-medium text-sm">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity((q) => q + 1)}
                                        className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className={`w-full py-3 rounded-xl font-semibold text-lg transition-all ${added
                                        ? 'bg-emerald-500 text-white'
                                        : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg active:scale-[0.98]'
                                    }`}
                            >
                                {added ? '✓ Added to Cart!' : `Add to Cart — $${(product.price * quantity).toFixed(2)}`}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
