import { createSlice } from '@reduxjs/toolkit';

// ---------- Helpers ----------

function loadCartFromStorage() {
    try {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

function persistCart(items) {
    localStorage.setItem('cart', JSON.stringify(items));
}

// ---------- Slice ----------

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: loadCartFromStorage(),
    },
    reducers: {
        addItem(state, action) {
            const product = action.payload;
            const existing = state.items.find((i) => i._id === product._id);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...product, quantity: 1 });
            }
            persistCart(state.items);
        },
        removeItem(state, action) {
            state.items = state.items.filter((i) => i._id !== action.payload);
            persistCart(state.items);
        },
        updateQuantity(state, action) {
            const { id, quantity } = action.payload;
            if (quantity <= 0) {
                state.items = state.items.filter((i) => i._id !== id);
            } else {
                const item = state.items.find((i) => i._id === id);
                if (item) item.quantity = quantity;
            }
            persistCart(state.items);
        },
        clearCart(state) {
            state.items = [];
            persistCart(state.items);
        },
    },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectTotalItems = (state) =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectTotalPrice = (state) =>
    state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export default cartSlice.reducer;
