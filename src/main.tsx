import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './app/theme/ThemeProvider'
import './styles/globals.css'
import App from './App'
import { tryHydrateFromUrlHash } from './app/services/dataService'


// Se l'URL contiene #data=..., importa lo stato condiviso
tryHydrateFromUrlHash()


ReactDOM.createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<ThemeProvider>
<BrowserRouter>
<App />
</BrowserRouter>
</ThemeProvider>
</React.StrictMode>
)