import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

import AdminLogin from './components/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import ProductManager from './components/ProductManager';
import OrderManager from './components/OrderManager';
import UserManager from './components/UserManager';

/**
 * Admin Dashboard — Internal management panel
 * Auth-protected with role-based access control.
 * Only users with role="admin" can access the dashboard.
 */
function AdminLayout() {
    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 flex">
            <Sidebar />
            <main className="flex-1 p-8 overflow-auto">
                <Routes>
                    <Route path="/" element={<DashboardOverview />} />
                    <Route path="/products" element={<ProductManager />} />
                    <Route path="/orders" element={<OrderManager />} />
                    <Route path="/users" element={<UserManager />} />
                </Routes>
            </main>
        </div>
    );
}

export default function App() {
    return (
        <Provider store={store}>
            <BrowserRouter>
                <Routes>
                    {/* Public route */}
                    <Route path="/login" element={<AdminLogin />} />

                    {/* Protected admin routes */}
                    <Route
                        path="/*"
                        element={
                            <ProtectedRoute>
                                <AdminLayout />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </BrowserRouter>
        </Provider>
    );
}
