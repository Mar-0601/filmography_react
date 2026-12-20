import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {AppProvider} from './context/AppContext.jsx'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider> 
      <App />
    </AppProvider>
  </StrictMode>,
)

//AppProvider envuelve a App, así App y sus componentes podrán aceder a las películas y géneros que hemos cargado desde el Context
