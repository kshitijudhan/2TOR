import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const interviewsSlice = createSlice({
  name: 'interviews',
  initialState,
  reducers: {
    addInterview(state, action) {
      state.items.push(action.payload)
    },
    cancelInterview(state, action) {
      const interview = state.items.find((item) => item.id === action.payload)
      if (interview) interview.status = 'Cancelled'
    },
  },
})

export const { addInterview, cancelInterview } = interviewsSlice.actions
export default interviewsSlice.reducer
