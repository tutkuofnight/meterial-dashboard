import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app.tsx'

import './assets/main.scss'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
