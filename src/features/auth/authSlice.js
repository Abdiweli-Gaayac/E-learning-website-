import { createSlice } from '@reduxjs/toolkit'
import { loadFromStorage, removeFromStorage, saveToStorage } from '../../utils/storage'

const STORAGE_KEY = 'auth'

const initialState = loadFromStorage(STORAGE_KEY, {
  user: null,
  isAuthenticated: false,
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, name } = action.payload
      state.user = { email, name: name || email?.split('@')?.[0] || 'Student' }
      state.isAuthenticated = true
      saveToStorage(STORAGE_KEY, state)
    },
    register: (state, action) => {
      const { email, name } = action.payload
      state.user = { email, name: name || email?.split('@')?.[0] || 'Student' }
      state.isAuthenticated = true
      saveToStorage(STORAGE_KEY, state)
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      removeFromStorage(STORAGE_KEY)
    },
  },
})

export const { login, register, logout } = authSlice.actions
export default authSlice.reducer

