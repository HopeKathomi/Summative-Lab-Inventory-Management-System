import { useState, useEffect } from 'react'
import './App.css'
import ViewItems from './components/ViewItems'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ViewItems/>
    </>
  )
}

export default App
