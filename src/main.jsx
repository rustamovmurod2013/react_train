import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CartProvider from './context/useContext.jsx'
import ChangeLanguage from './context/useChangeLang.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChangeLanguage>
      <CartProvider>
        <App />
      </CartProvider>
    </ChangeLanguage>
  </StrictMode>,
)
