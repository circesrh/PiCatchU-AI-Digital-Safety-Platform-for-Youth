import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import OnBoarding from './pages/OnBoarding.jsx'
import CallSimulationPage from './pages/CallSimulation/index.jsx'
import ChatSimulation from './pages/ChatSimulation/ChatSimulation.jsx'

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
        path: "/call-simulation",
        element: <CallSimulationPage />
      },
      {
        path: "/chat-simulation",
        element: <ChatSimulation />
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

