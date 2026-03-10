import { useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from '../store/cartSlice';

export default function CartItem({ item }) {
    const dispatch = useDispatch();

    return (
        <div className="flex items-center gap-4 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            {/* Thumbnail */}
            <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                🛍️
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 truncate">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-indigo-600 font-bold mt-1">${item.price.toFixed(2)}</p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                    onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }))}
                    className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors text-sm"
                >
                    −
                </button>
                <span className="px-3 py-1 border-x border-gray-200 font-medium text-sm min-w-[2rem] text-center">
                    {item.quantity}
                </span>
                <button
                    onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))}
                    className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors text-sm"
                >
                    +
                </button>
            </div>

            {/* Subtotal */}
            <div className="text-right min-w-[5rem]">
                <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
            </div>

            {/* Remove */}
            <button
                onClick={() => dispatch(removeItem(item._id))}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                title="Remove item"
            >
                ✕
            </button>
        </div>
    );
}
