import { useState, useEffect } from 'react'
import './App.css'
import ViewItems from './components/ViewItems'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-gray-100 '>
      <ViewItems/>
    </div>
  )
}

export default App
