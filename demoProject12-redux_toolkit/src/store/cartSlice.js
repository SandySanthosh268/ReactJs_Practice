import { createSlice } from '@reduxjs/toolkit';


const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addItem(state, action) {
      console.log(state);
      state.push(action.payload);
    },
    removeItem(state, action) {
      let itemId= action.payload
      let newProducts= state.filter(cardProducts=> cardProducts.id !== itemId)
      return newProducts;
    },
  },
});


export default cartSlice.reducer;
export let { addItem, removeItem } = cartSlice.actions;