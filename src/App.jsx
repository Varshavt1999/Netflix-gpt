import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Body from './components/Body'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Body/>
  )
}

export default App
