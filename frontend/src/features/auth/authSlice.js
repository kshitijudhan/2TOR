import { createSlice } from '@reduxjs/toolkit'

const TOKEN_KEY = '2tor_token'

export function readSavedToken() {
  return typeof window === 'undefined' ? null : window.localStorage.getItem(TOKEN_KEY)
}

export function saveToken(token) {
  window.localStorage.setItem(TOKEN_KEY, token)
}

export function removeSavedToken() {
  window.localStorage.removeItem(TOKEN_KEY)
}

const savedToken = readSavedToken()

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: savedToken,
    user: null,
    checking: Boolean(savedToken),
  },
  reducers: {
    setCredentials(state, action) {
      state.token = action.payload.token
      state.user = action.payload.user
      state.checking = false
    },
    setUser(state, action) {
      state.user = action.payload
      state.checking = false
    },
    clearAuth(state) {
      state.token = null
      state.user = null
      state.checking = false
    },
  },
})

export const { setCredentials, setUser, clearAuth } = authSlice.actions
export default authSlice.reducer
