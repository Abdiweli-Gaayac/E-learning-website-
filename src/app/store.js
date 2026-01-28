import { configureStore } from '@reduxjs/toolkit'
import coursesReducer from '../features/courses/coursesSlice'
import authReducer from '../features/auth/authSlice'
import progressReducer from '../features/progress/progressSlice'

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    auth: authReducer,
    progress: progressReducer,
  },
})

