import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/sofra-tokens.css'
import './styles/sofra-header.css'
import './styles/sofra-chefs.css'
import './styles/sofra-home.css'
import './styles/sofra-ui.css'
import App from './App'

const root = createRoot(document.getElementById('root')!)
root.render(
  <StrictMode>
    <App />
  </StrictMode>,
)

