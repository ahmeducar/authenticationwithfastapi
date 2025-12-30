import { createStore, combineReducers } from 'redux'
import authReducer from './reducer'

const rootReducer = combineReducers({
  auth: authReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const store = createStore(rootReducer)

