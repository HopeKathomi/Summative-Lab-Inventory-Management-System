import React, { use } from 'react'
import{useState, useEffect} from 'react'
const AddProduct = ({handleClick, fetchData, barCode}) => {

    const [formData, setFormData] = useState({
        code : String(barCode),
        product_name : "",
        brand : "",
        weight : "",
        packaging : "",
        ingredients : "",
        categories : "",
        quantity : "",
        nutriscore_grade : "",
        ecoscore_grade : "",
        nova_group : ""
    })

    function handleInput(e){
        const {name, value}= e.target
        setFormData(prev=> ({
            ...prev,
            [name]:value
        }))
        // console.log("Test: ",formData.product_name)
    } 
    
    async function handleSubmit(e){
        e.preventDefault()
        await fetch("http://127.0.0.1:5000/addProduct",{
            method : "POST",
            headers : {"Content-Type" : "application/json"},
            body : JSON.stringify(formData)
        })
        .then(res => res.json())
        .then(data => console.log(data))
        await fetchData()
        handleClick()
    }

  return (
    <div className='fixed inset-0 bg-black/50 min-w-full flex flex-col justify-start items-center overflow-y-auto pb-5'>
        <div className='flex min-w-full justify-end mt-5 mr-10'>
            <button onClick={handleClick}className='bg-white px-3 pb-2 rounded-lg text-3xl shadow-lg'>&times;</button>
        </div>
        <form className='flex flex-col justify-center items-center' onSubmit={handleSubmit}>
            <div className='flex flex-col gap-y-10 '>
                <div className='bg-gray-100 px-10 py-5 rounded-sm'>
                    <div>
                        <p>Product identifier</p>
                    </div>
                    <div className=' flex flex-col gap-y-2'>
                        <div className='flex flex-col'>
                            <label htmlFor=""> Barcode</label>
                            <input type="number" value={barCode}className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                        <div className='flex flex-row gap-x-25'>
                            <div className='flex flex-col'>
                                <label> Commercial product name</label>
                                <input type="text" name = "product_name" placeholder='Product name' value={formData.productName} onChange= {handleInput}className='bg-white rounded-lg px-2 py-2'/>
                            </div>
                            <div className='flex flex-col'>
                                <label> Brand owner</label>
                                <input type="text" placeholder='Brand' name="brand" value={formData.brand} onChange={handleInput} className='bg-white rounded-lg px-2 py-2'/>
                            </div>
                        </div>
                        <div className='flex flex-row gap-x-25'>
                            <div className='flex flex-col'>
                                <label>Net weight / volume</label>
                                <input type="number" name="weight" placeholder='weight'value={formData.weight} onChange={handleInput} className='bg-white rounded-lg px-2 py-2'/>
                            </div>
                            <div className='flex flex-col'>
                                <label> Packaging type</label>
                                <input type="text" placeholder='Packaging' name="packaging" value={formData.packaging} onChange={handleInput} className='bg-white rounded-lg px-2 py-2'/>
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
                            <input type="text" value={formData.ingredients} placeholder="ingredients" name="ingredients" onChange={handleInput} className='bg-white rounded-lg px-2 py-2' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="">categories</label>
                            <input type="text" placeholder='Categories' value={formData.categories} name="categories" onChange={handleInput}className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                    </div>
                    
                    <div className='flex flex-row gap-x-25'>
                        <div className='flex flex-col'>
                            <label htmlFor="">Quantity</label>
                            <input type="number" placeholder='Quantity' name="quantity" value={formData.quantity} onChange={handleInput} className='bg-white rounded-lg px-2 py-2'/>
                        </div>       
                    </div>
                </div>

                <div className='flex flex-col gap-y-10 bg-gray-100 px-10 py-5 rounded-sm'>
                    <div>Other</div>
                    <div className='flex flex-row gap-x-25'>
                        <div className='flex flex-col'>
                            <label htmlFor="">nutriscore_grade</label>
                            <input type="text" placeholder='nutriscore_grade' name="nutriscore_grade" value={formData.nutriscore_grade} onChange={handleInput} className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="">ecoscore_grade</label>
                            <input type="text" placeholder='ecoscore_grade' name="ecoscore_grade" value = {formData.ecoscore_grade} onChange={handleInput} className='bg-white rounded-lg px-2 py-2'/>
                        </div>
                    </div>
                    <div className='flex flex-row gap-x-25'>
                        <div className='flex flex-col'>
                            <label>nova_group</label>
                            <input type="number" name="nova_group" placeholder='nova_group' value={formData.nova_group} onChange={handleInput} className='bg-white rounded-lg px-2 py-2'/>
                        </div>                      
                    </div>
                </div>
            </div> 
            <div className='bg-blue-200 mt-5 max-w-20 flex justify-center py-2 px-3 rounded-sm hover:bg-blue-300'>
                <input type="submit" />   
            </div>  
        </form>
    </div>
  )
}

export default AddProduct