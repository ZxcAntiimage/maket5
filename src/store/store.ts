// store.ts
import { configureStore } from '@reduxjs/toolkit'
import navigationReducer from './slices/navigationSlice'
import carouselReducer from './slices/carouselSlice'
import catalogReducer from './slices/catalogSlice'
import formReducer from './slices/formSlice'
import subcatalogReducer from './slices/SubcatalogSlice';
import cartReducer from './slices/cartSlice'

const store = configureStore({
  reducer: {
    navigation: navigationReducer,
    carousel: carouselReducer,
    catalog: catalogReducer,
    form: formReducer,
    subcatalog: subcatalogReducer,
    cart: cartReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store