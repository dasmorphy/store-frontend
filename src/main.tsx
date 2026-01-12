import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Navbar from './components/common/navBar/NavBar.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <div className="max-w-full px-4 sm:px-6 lg:px-8 flex flex-col flex-1 min-h-screen pt-[85px] pb-20 bg-[#F0F2F5] overflow-y-auto">
        <App />
      </div>
    </BrowserRouter>
    {/* {sessionExpired && (
      <SessionExpired handleLogoutFromModal={handleLogoutFromModal} />
    )} */}
  </StrictMode>
)
