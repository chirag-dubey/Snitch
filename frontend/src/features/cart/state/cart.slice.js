
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    setItems: (state, action) => {
      state.items = action.payload;
    },

    addItems: (state, action) => {
      const newItem = action.payload;

      const existingItem = state.items.find(
        (item) => item.cartItemId === newItem.cartItemId
      );

      const stock = Number(newItem.stock);
      const hasStockLimit = Number.isFinite(stock);

      if (existingItem) {
        const nextQuantity =
          existingItem.quantity + newItem.quantity;

        existingItem.quantity = hasStockLimit
          ? Math.min(nextQuantity, stock)
          : nextQuantity;
      } else {
        state.items.push({
          ...newItem,
          quantity: hasStockLimit
            ? Math.min(newItem.quantity, stock)
            : newItem.quantity,
        });
      }
    },

    updateQuantity: (state, action) => {
      const { cartItemId, change } = action.payload;

      const item = state.items.find(
        (item) => item.cartItemId === cartItemId
      );

      if (!item) return;

      const nextQuantity = item.quantity + change;
      const stock = Number(item.stock);

      if (nextQuantity < 1) return;

      item.quantity = Number.isFinite(stock)
        ? Math.min(nextQuantity, stock)
        : nextQuantity;
    },

    removeItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item.cartItemId !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  setItems,
  addItems,
  updateQuantity,
  removeItem,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
