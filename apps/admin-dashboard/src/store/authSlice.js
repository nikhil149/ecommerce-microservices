import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { identityAPI } from '../services/api';

// ---------- Async thunks ----------

export const loginAdmin = createAsyncThunk(
    'auth/loginAdmin',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const data = await identityAPI.login(email, password);

            // Enforce admin role
            if (data.user?.role !== 'admin') {
                return rejectWithValue('Access denied — admin privileges required');
            }

            localStorage.setItem('admin_token', data.token);
            localStorage.setItem('admin_user', JSON.stringify(data.user));
            return data;
        } catch (err) {
            return rejectWithValue(err.message || 'Login failed');
        }
    }
);

export const validateSession = createAsyncThunk(
    'auth/validateSession',
    async (_, { rejectWithValue }) => {
        try {
            const user = await identityAPI.getMe();
            if (user.role !== 'admin') {
                localStorage.removeItem('admin_token');
                localStorage.removeItem('admin_user');
                return rejectWithValue('Not an admin');
            }
            return user;
        } catch (err) {
            localStorage.removeItem('admin_token');
            localStorage.removeItem('admin_user');
            return rejectWithValue(err.message);
        }
    }
);

// ---------- Slice ----------

const storedToken = localStorage.getItem('admin_token');
const storedUser = (() => {
    try { return JSON.parse(localStorage.getItem('admin_user')); } catch { return null; }
})();

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: storedUser,
        token: storedToken || null,
        isAuthenticated: !!storedToken && storedUser?.role === 'admin',
        loading: false,
        sessionChecked: !storedToken, // if no token, no session to check
        error: null,
    },
    reducers: {
        logout(state) {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
            localStorage.removeItem('admin_token');
            localStorage.removeItem('admin_user');
        },
        clearError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Login
            .addCase(loginAdmin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
                state.sessionChecked = true;
            })
            .addCase(loginAdmin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.isAuthenticated = false;
            })
            // Validate session
            .addCase(validateSession.pending, (state) => {
                state.loading = true;
            })
            .addCase(validateSession.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
                state.sessionChecked = true;
            })
            .addCase(validateSession.rejected, (state) => {
                state.loading = false;
                state.user = null;
                state.token = null;
                state.isAuthenticated = false;
                state.sessionChecked = true;
            });
    },
});

export const { logout, clearError } = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUser = (state) => state.auth.user;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;
export const selectSessionChecked = (state) => state.auth.sessionChecked;

export default authSlice.reducer;
