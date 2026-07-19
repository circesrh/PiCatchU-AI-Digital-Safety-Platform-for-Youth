import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import OnBoarding from './pages/OnBoarding.jsx'
import CallSimulationPage from './pages/CallSimulation/index.jsx'
import SimulationList from './pages/SimulationList/SimulationList.jsx'
import ChatSimulationRoom from './pages/SimulationList/ChatSimulationRoom.jsx'
import CallSimulationRoom from './pages/SimulationList/CallSimulationRoom.jsx'
import NewSimulation from './pages/ContributeSimulation/NewSimulation.jsx'
import ChatSimulation from './pages/ChatSimulation/ChatSimulation.jsx'
import AnalysisGemini from './pages/AiDetection/AnalysisGemini.jsx'
import AnalysisHistory from './pages/AiDetection/AnalysisHistory.jsx'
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
      {
        path: "/simulation-list",
        element: <SimulationList />
      },
      {
        path: "/chat-room",
        element: <ChatSimulationRoom />
      },
      {
        path: "/call-room",
        element: <CallSimulationRoom />
      },
      {
        path: "/contribute",
        element: <NewSimulation />
      },
      {
        path: "/chat-simulation",
        element: <ChatSimulation />
      },
      {
        path: "/analysis",
        element: <AnalysisGemini />
      },
      {
        path: "/analysis-history",
        element: <AnalysisHistory />
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

