import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { selectIsAuthenticated, selectSessionChecked, validateSession } from '../store/authSlice';

/**
 * Route guard for admin dashboard.
 * - Validates session on mount if a stored token exists
 * - Redirects to /login if not authenticated
 * - Shows a loading spinner while session is being validated
 */
export default function ProtectedRoute({ children }) {
    const dispatch = useDispatch();
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const sessionChecked = useSelector(selectSessionChecked);

    useEffect(() => {
        // If we have a token but haven't validated this session yet, check it
        if (!sessionChecked) {
            dispatch(validateSession());
        }
    }, [dispatch, sessionChecked]);

    // Still checking session — show loading
    if (!sessionChecked) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full" />
                    <p className="text-gray-400 text-sm">Validating session...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
