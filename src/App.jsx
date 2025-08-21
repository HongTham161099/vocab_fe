import { useState } from 'react'
import HomePage from './screens/HomePage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HomePage />      
    </>
  )
}

export default App
