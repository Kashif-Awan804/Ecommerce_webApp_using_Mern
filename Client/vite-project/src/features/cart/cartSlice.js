import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalQuantity: 0,
  },

  reducers: {
    // ADD TO CART
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((p) => p._id === item._id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }

      state.totalQuantity += 1;
    },

    // REMOVE COMPLETELY FROM CART
    removeFromCart: (state, action) => {
      const id = action.payload;
      const item = state.items.find((p) => p._id === id);

      if (item) {
        // decrease totalQuantity by the item's full quantity
        state.totalQuantity -= item.quantity;
      }

      // remove the item
      state.items = state.items.filter((p) => p._id !== id);
    },

    // INCREASE QUANTITY
    increaseQty: (state, action) => {
      const id = action.payload;
      const existing = state.items.find((p) => p._id === id);

      if (existing) {
        existing.quantity += 1;
        state.totalQuantity += 1;
      }
    },

    // DECREASE QUANTITY
    decreaseQty: (state, action) => {
      const id = action.payload;
      const existing = state.items.find((p) => p._id === id);

      if (existing && existing.quantity > 1) {
        existing.quantity -= 1;
        state.totalQuantity -= 1;
      } else {
        // if qty goes to zero → remove item
        state.totalQuantity -= existing.quantity;
        state.items = state.items.filter((p) => p._id !== id);
      }
    },

    // CLEAR CART COMPLETELY
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
    },

    proceedToCheckout: (state) => {
      // This can be expanded to handle checkout logic
      state.items = [];
      state.totalQuantity = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
  proceedToCheckout,
} = cartSlice.actions;

export default cartSlice.reducer;
