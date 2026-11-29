import React from 'react'
// import { useLocation } from "react-router-dom";

const UpdateProduct = () => {

  function viewProduct(){
    fetch("")
  }
  return (
    <div className='min-w-full'>
      <div className='flex flex-row bg-gray-100 justify-center shadow-sm gap-10 mx-40'>
        <div className='bg-white rounded-sm w-40'>
          nav
        </div>
        <div className='flex flex-col gap-2 w-150'>
          <div className='bg-white rounded-sm'>
            <h1>Product name</h1>
            <h1>Product weight</h1>
            <p>Brand: ----</p>
            <p>Brand Owner: ----</p>
          </div>
          <div className='flex flex-row bg-white rounded-sm'>
            <div>image</div>
            <div className='flex flex-col'>
              <p>name</p>
              <p>description</p>
              <div className='flex flex-row'>
                <div>weight</div>
                <div>Gross weight</div>
                <div>Shelf life</div>
                <div>Storage temp</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default UpdateProduct