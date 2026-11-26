import React from 'react'
import{useState} from 'react'
const AddProduct = ({handleClick}) => {
    const [close, setClose] = useState(false)
    function handleClose(e){
        setClose(true)
    }
  return (
    <div className='fixed inset-0 bg-black/50 min-w-full flex flex-col justify-start items-center overflow-y-auto pb-5'>
        <div className='flex min-w-full justify-end mt-5 mr-10'>
            <button onClick={handleClick}className='bg-white px-3 pb-2 rounded-lg text-3xl shadow-lg'>&times;</button>
        </div>
        <form className=''>
            <div className='flex flex-col gap-y-10 '>
                <div className='bg-gray-100 px-10 py-5 rounded-sm'>
                    <div>
                        <p>Product identifier</p>
                    </div>
                    <div className=' flex flex-col gap-y-2'>
                        <div>
                            <label htmlFor=""> Barcode</label>
                            <input type="number" className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                        <div className='flex flex-row gap-x-25'>
                            <div className='flex flex-col'>
                                <label> Commercial product name</label>
                                <input type="text" placeholder='Product name' className='bg-white rounded-lg px-2 py-2'/>
                            </div>
                            <div className='flex flex-col'>
                                <label> Brand owner</label>
                                <input type="text" placeholder='Brand' className='bg-white rounded-lg px-2 py-2'/>
                            </div>
                        </div>
                        <div className='flex flex-row gap-x-25'>
                            <div className='flex flex-col'>
                                <label>Net weight / volume</label>
                                <input type="number" placeholder='weight' className='bg-white rounded-lg px-2 py-2'/>
                            </div>
                            <div className='flex flex-col'>
                                <label> Packaging type</label>
                                <input type="text" placeholder='Packaging' className='bg-white rounded-lg px-2 py-2'/>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className='flex flex-col gap-y-10 bg-gray-100 px-10 py-5 rounded-sm'>
                    <div>
                        Ingredients
                    </div>
                    <div className='flex flex-row gap-x-25'>
                        <div className='flex flex-col'>
                            <label htmlFor="">Ingredients</label>
                            <input type="text" name="" id="" />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="">categories</label>
                            <input type="text"placeholder='Categories' className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                    </div>
                    
                    <div className='flex flex-row gap-x-25'>
                        <div className='flex flex-col'>
                            <label htmlFor="">Quantity</label>
                            <input type="text" placeholder='Quantity' className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                        
                    </div>
                </div>

                <div className='flex flex-col gap-y-10 bg-gray-100 px-10 py-5 rounded-sm'>
                    <div>Other</div>
                    <div className='flex flex-row gap-x-25'>
                        <div className='flex flex-col'>
                            <label htmlFor="">nutriscore_grade</label>
                            <input type="text" placeholder='nutriscore_grade' className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="">ecoscore_grade</label>
                            <input type="text" placeholder='ecoscore_grade' className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                    </div>
                    <div className='flex flex-row gap-x-25'>
                        <div className='flex flex-col'>
                            <label>nova_group</label>
                            <input type="number" name="" id="" placeholder='nova_group' className='bg-white rounded-lg px-2 py-2'/>
                        </div>                      
                    </div>
                </div>
            </div>   
        </form>
    </div>
  )
}

export default AddProduct