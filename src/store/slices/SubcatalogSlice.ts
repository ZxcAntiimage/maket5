
import { createSlice } from '@reduxjs/toolkit';

type SubCatalogCategory = 
  | 'all'
  | 'discounts'
  | 'category1'
  | 'category2'
  | 'category3'
  | 'category4'
  | 'category5';

interface SubCatalogState {
  currentCategory: SubCatalogCategory;
}

const initialState: SubCatalogState = {
  currentCategory: 'all',
};

export const subcatalogSlice = createSlice({
  name: 'subcatalog',
  initialState,
  reducers: {
    setSubCatalogCategory: (state, action) => {
      state.currentCategory = action.payload;
    },
  },
});

export const { setSubCatalogCategory } = subcatalogSlice.actions;
export default subcatalogSlice.reducer;