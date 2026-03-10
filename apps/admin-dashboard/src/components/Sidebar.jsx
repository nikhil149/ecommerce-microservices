import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, logout } from '../store/authSlice';

const NAV_ITEMS = [
    { to: '/', icon: '📊', label: 'Overview' },
    { to: '/products', icon: '📦', label: 'Products' },
    { to: '/orders', icon: '🛒', label: 'Orders' },
    { to: '/users', icon: '👥', label: 'Users' },
];

export default function Sidebar() {
    const dispatch = useDispatch();
    const user = useSelector(selectUser);

    return (
        <aside className="w-64 bg-gray-800 border-r border-gray-700 min-h-screen flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-gray-700">
                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm">⚡</span>
                    Admin Panel
                </h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive
                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                                : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                            }`
                        }
                    >
                        <span className="text-lg">{item.icon}</span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* User + Logout */}
            <div className="p-4 border-t border-gray-700">
                <div className="flex items-center gap-3 px-4 py-2 mb-2">
                    <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm text-white font-medium truncate">{user?.name || 'Admin'}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email || 'admin@shop.com'}</p>
                    </div>
                </div>
                <button
                    onClick={() => dispatch(logout())}
                    className="w-full px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-colors flex items-center gap-2"
                >
                    <span>🚪</span> Sign Out
                </button>
            </div>
        </aside>
    );
}
