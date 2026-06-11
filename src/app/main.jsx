import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/index.scss'
import '../utils/chart/chartSetup'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
