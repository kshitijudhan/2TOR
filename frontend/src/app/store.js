import { configureStore } from '@reduxjs/toolkit'
import authReducer from '@/features/auth/authSlice'
import interviewsReducer from '@/features/interviews/interviewsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    interviews: interviewsReducer,
  },
})
