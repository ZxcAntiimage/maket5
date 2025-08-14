import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface FormData {
  name?: string
  phone?: string
  email?: string
}

interface FormState {
  data: FormData
}

const initialState: FormState = {
  data: {},
}

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setFormData: (state, action: PayloadAction<FormData>) => {
      state.data = action.payload
    },
    resetForm: () => initialState,
  },
})

export const { setFormData, resetForm } = formSlice.actions
export default formSlice.reducer