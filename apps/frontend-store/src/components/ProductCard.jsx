import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

const CATEGORY_EMOJIS = {
    Electronics: '🎧',
    Food: '☕',
    Sports: '👟',
    Fashion: '👗',
    Home: '🏠',
    general: '🛍️',
};

export default function ProductCard({ product }) {
    const dispatch = useDispatch();

    return (
        <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col">
            {/* Image placeholder */}
            <Link to={`/products/${product._id}`} className="block">
                <div className="w-full h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-300">
                    {CATEGORY_EMOJIS[product.category] || '🛍️'}
                </div>
            </Link>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <Link to={`/products/${product._id}`}>
                    <h3 className="text-lg font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                </Link>
                <p className="text-sm text-gray-500 mt-1">{product.category}</p>
                {product.description && (
                    <p className="text-sm text-gray-400 mt-2 line-clamp-2">{product.description}</p>
                )}

                <div className="mt-auto pt-4 flex justify-between items-center">
                    <span className="text-xl font-bold text-indigo-600">${product.price.toFixed(2)}</span>
                    <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${product.inStock
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-red-100 text-red-600'
                            }`}
                    >
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>

                <button
                    onClick={() => dispatch(addItem(product))}
                    disabled={!product.inStock}
                    className={`w-full mt-4 py-2.5 rounded-xl font-medium transition-all ${product.inStock
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md active:scale-[0.98]'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                >
                    {product.inStock ? '+ Add to Cart' : 'Sold Out'}
                </button>
            </div>
        </div>
    );
}
