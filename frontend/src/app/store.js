import { configureStore } from '@reduxjs/toolkit'
import interviewsReducer from '@/features/interviews/interviewsSlice'

export const store = configureStore({
  reducer: {
    interviews: interviewsReducer,
  },
})
