import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserContext from './context1/UserContext.jsx'
import UserState1 from './context1/UserState1.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserState1>
      <App />
    </UserState1>
  </StrictMode>
)
