import { useState, useEffect, useMemo } from 'react';
import { catalogAPI } from '../services/api';
import ProductCard from './ProductCard';

// Mock data fallback when catalog service is unavailable
const MOCK_PRODUCTS = [
    { _id: '1', name: 'Wireless Headphones', description: 'Premium noise-cancelling headphones with 30h battery life', price: 79.99, category: 'Electronics', inStock: true },
    { _id: '2', name: 'Organic Coffee Beans', description: 'Single-origin Arabica beans, freshly roasted', price: 14.99, category: 'Food', inStock: true },
    { _id: '3', name: 'Running Shoes', description: 'Lightweight performance shoes with responsive cushioning', price: 129.99, category: 'Sports', inStock: true },
    { _id: '4', name: 'Silk Scarf', description: 'Hand-printed luxury silk scarf', price: 49.99, category: 'Fashion', inStock: true },
    { _id: '5', name: 'Smart Watch', description: 'Fitness tracker with heart rate monitor and GPS', price: 199.99, category: 'Electronics', inStock: true },
    { _id: '6', name: 'Yoga Mat', description: 'Extra-thick non-slip exercise mat', price: 34.99, category: 'Sports', inStock: false },
    { _id: '7', name: 'Table Lamp', description: 'Minimalist LED desk lamp with USB charging', price: 44.99, category: 'Home', inStock: true },
    { _id: '8', name: 'Green Tea Set', description: 'Traditional ceramic teapot with 4 cups', price: 29.99, category: 'Food', inStock: true },
    { _id: '9', name: 'Denim Jacket', description: 'Classic-fit washed denim jacket', price: 89.99, category: 'Fashion', inStock: true },
];

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        catalogAPI
            .getProducts()
            .then(setProducts)
            .catch(() => setProducts(MOCK_PRODUCTS))
            .finally(() => setLoading(false));
    }, []);

    // Derive unique categories from product data
    const categories = useMemo(
        () => ['All', ...new Set(products.map((p) => p.category))],
        [products]
    );

    // Filter products by search + category
    const filtered = useMemo(() => {
        return products.filter((p) => {
            const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [products, search, selectedCategory]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* Search */}
                <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                </div>

                {/* Category Filter */}
                <div className="flex gap-2 flex-wrap">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCategory === cat
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                    {selectedCategory === 'All' ? 'All Products' : selectedCategory}
                </h2>
                <span className="text-sm text-gray-500">{filtered.length} products</span>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-white rounded-2xl p-5 animate-pulse">
                            <div className="w-full h-48 bg-gray-200 rounded-lg mb-4" />
                            <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                            <div className="h-4 bg-gray-100 rounded w-1/4 mb-4" />
                            <div className="h-10 bg-gray-200 rounded-xl" />
                        </div>
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                    <span className="text-5xl block mb-4">🔍</span>
                    <p className="text-lg">No products found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filter</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}
