import { createSlice } from '@reduxjs/toolkit';

let dataFromWeb = JSON.parse(localStorage.getItem("cart"))
const cartSlice = createSlice({
  name: 'cart',
  initialState: dataFromWeb,
  reducers: {
    addItem(state, action) {
      console.log(state);
      state.push(action.payload);
      localStorage.setItem("cart",JSON.stringify([...state]))
    },
    removeItem(state, action) {
      let itemId= action.payload
      let newProducts= state.filter(cardProducts=> cardProducts.id !== itemId)
      localStorage.setItem("cart",JSON.stringify([...newProducts]))

      return newProducts;
    },
  },
});

export default cartSlice.reducer;

export let { addItem, removeItem } = cartSlice.actions;
