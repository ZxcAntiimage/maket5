import { createSlice, PayloadAction } from '@reduxjs/toolkit';


export type Page = 'home' | 'catalog' | 'production' | 'about' | 'contacts' | 'delivery';


export type NavigationState = {
  currentPage: Page;
  productPage: string | null; 
};


export const initialNavigationState: NavigationState = {
  currentPage: 'home',
  productPage: null,
};


const navigationSlice = createSlice({
  name: 'navigation',
  initialState: initialNavigationState,
  reducers: {
    setCurrentPage: (state, action: PayloadAction<Page>) => {
      state.currentPage = action.payload;
      state.productPage = null; 
    },
    setProductPage: (state, action: PayloadAction<string | null>) => {
      state.productPage = action.payload;
    },
    resetProductPage: (state) => {
      state.productPage = null;
    },
  },
});

export const { 
  setCurrentPage, 
  setProductPage, 
  resetProductPage 
} = navigationSlice.actions;

export default navigationSlice.reducer;