import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import NumberContext from './Context/Context.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NumberContext>
      <App />
    </NumberContext>
  </StrictMode>,
)
