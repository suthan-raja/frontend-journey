import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './Welcome'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Front end Jouney with React</h1>
      <Welcome name = "king"/>
    </>
  )
}

export default App
