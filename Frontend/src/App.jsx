import { useState, useEffect } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import ViewItems from './components/ViewItems'
import UpdateProduct from './components/UpdateProduct';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-gray-100 '>
      <Routes>
        <Route path="/" element={<ViewItems />} />
        {/* <Route path="/add-product" element={<ViewItems />} /> */}
            {/* <Route path="/products/:code" element={<UpdateProduct />} /> */}
      </Routes>
    </div>
  )
}

export default App
