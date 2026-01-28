import { createSlice } from '@reduxjs/toolkit'
import { loadFromStorage, saveToStorage } from '../../utils/storage'

const STORAGE_KEY = 'progress'

const initialState = loadFromStorage(STORAGE_KEY, {
  // courseId -> { completedLessonIds: string[] }
  byCourse: {},
  enrolled: [],
})

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    enrollCourse: (state, action) => {
      const { courseId } = action.payload
      if (!state.enrolled) state.enrolled = []
      if (!state.enrolled.includes(courseId)) {
        state.enrolled.push(courseId)
        saveToStorage(STORAGE_KEY, state)
      }
    },
    markLessonComplete: (state, action) => {
      const { courseId, lessonId } = action.payload
      if (!state.byCourse[courseId]) state.byCourse[courseId] = { completedLessonIds: [] }
      const set = new Set(state.byCourse[courseId].completedLessonIds)
      set.add(lessonId)
      state.byCourse[courseId].completedLessonIds = Array.from(set)
      saveToStorage(STORAGE_KEY, state)
    },
    resetCourseProgress: (state, action) => {
      const { courseId } = action.payload
      delete state.byCourse[courseId]
      saveToStorage(STORAGE_KEY, state)
    },
  },
})

export const { enrollCourse, markLessonComplete, resetCourseProgress } = progressSlice.actions
export default progressSlice.reducer

