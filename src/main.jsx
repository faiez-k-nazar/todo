import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import App from './App'
import { store, persistor } from './store'

const root = createRoot(document.getElementById('root'))

const theme = createTheme({})

root.render(
	<ThemeProvider theme={theme}>
		<CssBaseline />
		<Provider store={store}>
			<PersistGate loading={null} persistor={persistor}>
				<App />
			</PersistGate>
		</Provider>
	</ThemeProvider>
)
