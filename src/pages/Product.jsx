import { useState } from "react"

const Product = () => {
    const [product,setProduct]=useState({name:"",price:"",category:"",brand:""})
    const [data, setData] = useState(JSON.parse(localStorage.getItem("product")) || []);
    const handleChange=(e)=>{
        setProduct({...product,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(product.name==""||product.price==""||product.category=="" || product.brand=="")
        {
            alert("Enter All the Details")
            return
        }
        const local=JSON.parse(localStorage.getItem("product"))||[]
        local.push(product)
        localStorage.setItem("product",JSON.stringify(local))
        setData(local);
        setProduct({name:"",price:"",category:"",brand:""})
    }
  return (
    <>
    <div className="bg-purple-800  min-h-screen">
        <div className="flex justify-center p-20">
                  <form onSubmit={handleSubmit} className="bg-white rounded-2xl py-10 px-25 w-fit">
            <h1 className="font-bold text-3xl mb-5 text-center text-purple-800">Product Management Form</h1>
            <label htmlFor="name" className="font-semibold w-30 inline-block">Product Name</label>:
            <input type="text" id="name" className="border-2 p-1 m-2 rounded-3xl" name="name" onChange={handleChange} value={product.name} /><br />
            <label htmlFor="price" className="font-semibold w-30 inline-block">Enter Price</label>:
            <input type="text" id="price" className="border-2 p-1 m-2 rounded-3xl" name="price" onChange={handleChange} value={product.price} /><br />
            <label htmlFor="category" className="font-semibold w-30 inline-block">Enter Category</label>:
            <input type="text" id="category" className="border-2 p-1 m-2 rounded-3xl" name="category" onChange={handleChange} value={product.category} /><br />
            <label htmlFor="brand" className="font-semibold w-30 inline-block">Enter Brand</label>:
            <input type="text" id="brand" className="border-2 p-1 m-2 rounded-3xl" name="brand" onChange={handleChange} value={product.brand} /><br />
            <input type="submit" className="bg-purple-800 text-white font-bold w-40 p-2 rounded-2xl block mx-auto mt-8 " value="Add Product"/>
            
        </form>
      
        </div>
        {data.length>0?<h1 className="font-bold text-3xl text-center text-white">Product List</h1>:""}
        <div className="flex flex-wrap justify-center gap-8 p-15">
                 {
            data.map((e,i)=>(
                <div key={i} className="bg-white w-60 p-4 rounded-3xl">
                    <h1 className="font-bold text-center">Product:{i+1}</h1>
                    <p> <span className="font-semibold w-20 inline-block"> Name</span>: {e.name}</p>
                    <p> <span className="font-semibold  w-20 inline-block"> Price</span>: {e.price}</p>
                    <p> <span className="font-semibold w-20 inline-block"> Category</span>: {e.category}</p>
                    <p> <span className="font-semibold w-20 inline-block"> Brand</span>: {e.brand}</p>
                </div>
            ))
        }
        </div>
    </div>
    </>
  )
}

export default Product