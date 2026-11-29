import React from 'react'

const UpdateProduct = () => {

  function getData(){
    // query external database to get more information
  }
  return (
    <div className='flex flex-row'>
      <div>
        Product catalog
      </div>
      <div className='flex flex-col'>
        <div>name</div>
        <div>details</div>
      </div>
    </div>
  )
}

export default UpdateProduct