import React from 'react'
import { useLocation } from "react-router-dom";

const UpdateProduct = ({newData, onClose}) => {
  console.log(newData)

  function handleDelete(code){
    fetch(`http://127.0.0.1:5000/deleteProduct/${code}`,{
      method:"DELETE",
    })
    .then(res=>res.json())
    .then(data=>console.log(data))
    onClose()
  }

  return (
    <div className='min-w-full fixed inset-0 bg-black/50 min-h-full flex justify-center items-center'>
      <div className='flex flex-row bg-gray-100 justify-center shadow-sm gap-10 mx-40 py-4 px-4 rounded-sm'>
        <div className='bg-white rounded-sm w-40 flex flex-col items-center py-4'>
          <button className='bg-blue-300 py-2 px-1 rounded-sm' onClick={onClose}>View Catalogue</button>
        </div>
        <div className='flex flex-col gap-2 w-150'>
          <div className='bg-white rounded-sm px-4 py-2'>
            <h1>{newData.selectedProduct?.product_name}</h1>
            <h1>{newData.selectedProduct?.quantity}</h1>
            <p>Brand: {newData.selectedProduct?.brands}</p>
          </div>
          <div className='flex flex-row bg-white rounded-sm px-4 py-2'>
            <div>
              <img src={newData.selectedProduct?.image_front_small_url} alt="" />
            </div>
            <div className='flex flex-col mx-8'>
              <p>{newData.selectedProduct?.product_name}</p>
              <div className='flex flex-row gap-4 mt-4'>
                <div className='flex flex-col'>
                  <div>Type:</div> 
                  <div className='bg-gray-100 py-1 px-2 rounded-sm'>{newData.selectedProduct?.product_type}</div>
                </div>
                <div>
                  <div>Packaging:</div>
                  <div className='bg-gray-100 py-1 px-2 rounded-sm'>{newData.selectedProduct?.packaging}</div>
                </div>
                <div>
                  <div>Shelf life:</div>
                  <div className='bg-gray-100 py-1 px-2 rounded-sm'>{newData.selectedProduct?.expiration_date}</div> 
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='flex flex-col justify-end'>
          <button className='bg-red-300 py-1 px-4 rounded-sm' onClick={()=>handleDelete(newData.selectedProduct?.code)}>Delete</button>
        </div>
      </div>
      
    </div>
  )
}

export default UpdateProduct