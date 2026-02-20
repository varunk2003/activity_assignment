import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    return res.json();
  }
);

const slice = createSlice({
  name: "products",
  initialState: {
    list: [],
    loading: false
  },
  reducers: {
    updateProduct: (state, action) => {
      const index = state.list.findIndex(
        p => p.id === action.payload.id
      );
      state.list[index] = action.payload;
    }
  },

  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      });
  }
});

export const { updateProduct } = slice.actions;
export default slice.reducer;
