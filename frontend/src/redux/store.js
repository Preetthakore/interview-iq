import { configureStore } from '@reduxjs/toolkit'
import userslice from './userSlice.js'

export default configureStore({
  reducer: {
    user:userslice
  },
})