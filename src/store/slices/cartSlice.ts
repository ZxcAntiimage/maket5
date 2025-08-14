import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type CartItem = {
	 id: string
	 title: string
	 price: number
	 image?: string
	 qty: number
}

export type AddItemPayload = {
	 id: string
	 title: string
	 price: number
	 image?: string
}

export type CartState = {
	 items: CartItem[]
}

const initialState: CartState = {
	 items: [],
}

const cartSlice = createSlice({
	 name: 'cart',
	 initialState,
	 reducers: {
		 addItem: (state, action: PayloadAction<AddItemPayload>) => {
			 const { id, title, price, image } = action.payload
			 const existing = state.items.find(i => i.id === id)
			 if (existing) {
				 existing.qty += 1
			 } else {
				 state.items.push({ id, title, price, image, qty: 1 })
			 }
		 },
		 removeItem: (state, action: PayloadAction<string>) => {
			 state.items = state.items.filter(i => i.id !== action.payload)
		 },
		 incrementQty: (state, action: PayloadAction<string>) => {
			 const item = state.items.find(i => i.id === action.payload)
			 if (item) item.qty += 1
		 },
		 decrementQty: (state, action: PayloadAction<string>) => {
			 const item = state.items.find(i => i.id === action.payload)
			 if (item && item.qty > 1) item.qty -= 1
		 },
		 clearCart: (state) => {
			 state.items = []
		 },
	 },
})

export const { addItem, removeItem, incrementQty, decrementQty, clearCart } = cartSlice.actions
export default cartSlice.reducer


