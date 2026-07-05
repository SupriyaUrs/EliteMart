import { createSlice } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('elitemart_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Failed to load cart from localStorage', error);
    return [];
  }
};

const saveCartToStorage = (items) => {
  try {
    localStorage.setItem('elitemart_cart', JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save cart to localStorage', error);
  }
};

const calculateTotals = (items) => {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Delivery Fee: ₹400, free for orders above ₹7000
  const deliveryCharges = totalPrice > 0 && totalPrice < 7000 ? 400 : 0;
  const grandTotal = totalPrice + deliveryCharges;

  return {
    totalQuantity,
    totalPrice: parseFloat(totalPrice.toFixed(2)),
    deliveryCharges,
    grandTotal: parseFloat(grandTotal.toFixed(2)),
  };
};

const initialItems = loadCartFromStorage();
const initialTotals = calculateTotals(initialItems);

const initialState = {
  items: initialItems,
  ...initialTotals,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { id, title, price, thumbnail, discountPercentage, category, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      const quantityToAdd = quantity || 1;

      if (existingItem) {
        existingItem.quantity += quantityToAdd;
      } else {
        state.items.push({
          id,
          title,
          price,
          thumbnail,
          discountPercentage,
          category,
          quantity: quantityToAdd,
        });
      }

      saveCartToStorage(state.items);
      Object.assign(state, calculateTotals(state.items));
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveCartToStorage(state.items);
      Object.assign(state, calculateTotals(state.items));
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
      saveCartToStorage(state.items);
      Object.assign(state, calculateTotals(state.items));
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(i => i.id !== action.payload);
        }
      }
      saveCartToStorage(state.items);
      Object.assign(state, calculateTotals(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      saveCartToStorage(state.items);
      Object.assign(state, calculateTotals(state.items));
    },
  },
});

export const { addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
