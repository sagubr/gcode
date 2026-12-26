import '@fontsource-variable/dm-sans'
import '@fontsource-variable/space-grotesk'
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './app'
import './base.css'

const root = document.getElementById('root')
if (!root) throw Error('Raiz da interface ausente')

ReactDOM.createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
