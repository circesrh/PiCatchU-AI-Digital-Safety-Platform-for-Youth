import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import OnBoarding from './pages/OnBoarding.jsx'
import Homepage from './pages/Homepage/Homepage.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <OnBoarding />
      }, 
      {
        path: "/homepage",
        element: <Homepage />
      },
      {
        path: "/call-simulation",
        element: <CallSimulationPage />
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

