import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import todosReducer from './todosSlice'

const rootReducer = combineReducers({
	todos: todosReducer
})

const persistConfig = {
	key: 'root',
	storage,
	whitelist: ['todos']
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
	reducer: persistedReducer,
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({
			serializableCheck: {
				ignoredActions: ['persist/PERSIST']
			}
		})
})

export const persistor = persistStore(store)


