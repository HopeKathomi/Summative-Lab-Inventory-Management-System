import React from 'react'
import { useState, useEffect } from 'react'
import AddProduct from './AddProduct'
import UpdateProduct from './UpdateProduct'

const ViewItems = () => {

    const [products, setProducts] = useState([])
    const [newProduct, setNewProduct] = useState([])
    const [showInputForm, setShowInputForm] = useState(false)
    const [barCode, setBarCode] = useState(30000000000000)

    function fetchData(){
        fetch("http://127.0.0.1:5000/")
        .then(res=>res.json())
        .then(data => setProducts(data))
    }

    useEffect(()=>{
       fetchData() 
    },[])

    // console.log(products)
    // products.map((prod)=>console.log(prod.product.code))
    function handleClick(){
        // e.preventDefault()
        setShowInputForm(prev=>!prev)
        setBarCode(prev => prev + 1)
        console.log("close")
    }


    // function addItem(){
    //     try {
    //         fetch("http://127.0.0.1:5000/addProduct", {
    //         method : "POST",
    //         headers : {"Content-Type" : "application/json"},
    //         body : JSON.stringify(newProduct)
    //         })
    //         .then(res=>res.json())
    //         .then(data => console.log(data))
    //     } catch (error){
    //         console.error("Request failed: ", error)
    //     }
        
    // }
  return (
    <div className='flex flex-col items-center py-10'>
        <div>
            <button className='bg-blue-200 py-3 px-3 rounded-lg hover:bg-blue-300' onClick={handleClick}>Add product</button>
        </div>
        <div className='flex justify-center items center my-10 mx-40 py-5 px-10 shadow-sm'>
            <table className='text-left min-w-full'>
                <thead className='bg-gray-100'>
                    <tr>
                        <th className='py-5 px-10'>BARCODE</th>
                        <th>PRODUCT NAME</th>
                        <th>CATEGORY</th>
                        <th>NUTRI-SCORE</th>
                        <th>ECO-SCORE</th>
                        <th>NOVA CLASS</th>
                        <th>DATA COMPLETENESS</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((prod, index)=>(
                            <tr key={index} className='hover:bg-gray-100'>
                                <td className='py-5 px-10'>{prod.product.code}</td>
                                <td>{prod.product.product_name}</td>
                                <td>{prod.product.categories}</td>
                                <td>{prod.product.nutriscore_grade}</td>
                                <td>{prod.product.ecoscore_grade}</td>
                                <td>{prod.product.nova_group}</td>
                                <td>{prod.product.data_completeness}</td>    
                            </tr>
                        ))
                    }
                    
                </tbody>
            </table>
        </div>
        { showInputForm ? <AddProduct handleClick={handleClick} fetchData={fetchData} barCode={barCode}/> : false}
        {/* <AddProduct setShowInputForm={setShowInputForm} showInputForm={showInputForm}/> */}
        <UpdateProduct products={products}/>
        
    </div>
  )
}

export default ViewItems