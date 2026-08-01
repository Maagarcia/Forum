import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './pages/App.jsx'
import Cadastro from './pages/cadastro/Cadastro.jsx'
import Dashboard from './pages/dashboard/Dashboard.jsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Chat from './pages/chat/Chat.jsx'
const routes = createBrowserRouter([
  {
    path:'/',
    element:<App/>
  },
  {
    path:'/cadastro',
    element:<Cadastro/>
  },
  {
    path:'/dashboard',
    element:<Dashboard/>
  },
  {
    path:'/dashboard/:hash',
    element:<Chat/>
  }

])

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  <RouterProvider router={routes}/>
)
