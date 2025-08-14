import { createSlice } from '@reduxjs/toolkit';

type Category = {
  id: string;
  name: string;
};

type CatalogState = {
  categories: Category[];
  currentCategory: string | null;
};

const initialState: CatalogState = {
  categories: [
    {
        id: "1",
        name: "Каталог"
    },
    {
        id: "2",
        name: "Наше производство"
    },
    {
        id: "3",
        name: "О компании",
    },
    {
        id: "4",
        name: "Контакты",
    }
  ],
  currentCategory: null,
};

export const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setCurrentCategory: (state, action) => {
      state.currentCategory = action.payload;
    },
  },
});

export const { setCurrentCategory } = catalogSlice.actions;
export default catalogSlice.reducer;