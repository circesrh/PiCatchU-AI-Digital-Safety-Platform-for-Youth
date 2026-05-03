import { useState } from 'react'
import './App.css'
import PrimaryButton from './components/ui/PrimaryButton'
import { Outlet } from 'react-router-dom'

function App() {

  return (
    <>
      <Outlet />
    </>
  )
}

export default App
