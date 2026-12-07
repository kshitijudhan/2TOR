import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  loading: true,
  error: null,
}

const interviewsSlice = createSlice({
  name: 'interviews',
  initialState,
  reducers: {
    setInterviews(state, action) {
      state.items = action.payload
      state.loading = false
      state.error = null
    },
    setInterviewsError(state, action) {
      state.loading = false
      state.error = action.payload
    },
    addInterview(state, action) {
      state.items.push(action.payload)
      state.error = null
    },
    updateInterview(state, action) {
      const savedInterview = action.payload
      const index = state.items.findIndex((item) => item._id === savedInterview._id)
      if (index !== -1) state.items[index] = savedInterview
      state.error = null
    },
    clearInterviews(state) {
      state.items = []
      state.loading = true
      state.error = null
    },
  },
})

export const { setInterviews, setInterviewsError, addInterview, updateInterview, clearInterviews } = interviewsSlice.actions
export default interviewsSlice.reducer
