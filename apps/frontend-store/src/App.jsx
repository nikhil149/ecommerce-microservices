import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Checkout from './components/Checkout';
import OrderHistory from './components/OrderHistory';
import ProtectedRoute from './components/ProtectedRoute';

/**
 * Frontend Store — Customer-facing storefront
 * Uses React Router for client-side navigation and Redux Toolkit
 * for global auth + cart state management.
 */
function HomePage() {
    return (
        <>
            <HeroSection />
            <ProductList />
        </>
    );
}

export default function App() {
    return (
        <Provider store={store}>
            <BrowserRouter>
                <div className="min-h-screen bg-gray-50 flex flex-col">
                    <Navbar />

                    <main className="flex-1">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/products" element={<ProductList />} />
                            <Route path="/products/:id" element={<ProductDetail />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/login" element={<LoginForm />} />
                            <Route path="/register" element={<RegisterForm />} />
                            <Route
                                path="/checkout"
                                element={
                                    <ProtectedRoute>
                                        <Checkout />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/orders"
                                element={
                                    <ProtectedRoute>
                                        <OrderHistory />
                                    </ProtectedRoute>
                                }
                            />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </BrowserRouter>
        </Provider>
    );
}
