import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated, selectAuthLoading } from '../store/authSlice';

/**
 * Route guard that redirects unauthenticated users to the login page.
 * The current path is passed as a redirect param so the user returns
 * to the intended page after login.
 */
export default function ProtectedRoute({ children }) {
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const loading = useSelector(selectAuthLoading);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to={`/login?redirect=${window.location.pathname}`} replace />;
    }

    return children;
}
