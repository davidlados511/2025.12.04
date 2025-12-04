import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(8)

  useEffect(() => {
    console.log('Az App komponens betöltődött.')
    const handleUpClick = () => setCount((count) => count + 1)
    const handleDownClick = () => setCount((count) => count > 0 ? count - 1 : 0)

    const upButton = document.querySelector('#kezeloPanel button:first-of-type')
    const downButton = document.querySelector('#kezeloPanel button:last-of-type')

    upButton.addEventListener('click', handleUpClick)
    downButton.addEventListener('click', handleDownClick)

    return () => {
      console.log('Az App komponens elhagyásra került.')
      upButton.removeEventListener('click', handleUpClick)
      downButton.removeEventListener('click', handleDownClick)
    }
  }, [])

  return (
    <>
    <h1>Egyszerű számláló</h1>
    <div id="kezeloPanel">
      <button>+</button>
      <p>{count}</p>
      <button>-</button>
    </div>
    </>
  )
}

export default App
