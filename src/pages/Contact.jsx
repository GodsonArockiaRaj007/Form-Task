import { useState } from "react"

const Contact = () => {
    const [contact,setContact]=useState({name:"",mobile:"",email:""})
    const [data, setData] = useState(JSON.parse(localStorage.getItem("contact")) || []);
    const handleChange=(e)=>{
        setContact({...contact,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(contact.name==""||contact.mobile==""||contact.email=="")
        {
            alert("Enter All the Details")
            return
        }
        const local=JSON.parse(localStorage.getItem("contact"))||[]
        local.push(contact)
        localStorage.setItem("contact",JSON.stringify(local))
        setData(local);
        setContact({name:"",mobile:"",email:""})
    }
  return (
    <>
    <div className="bg-purple-800  min-h-screen">
        <div className="flex justify-center p-20">
                  <form onSubmit={handleSubmit} className="bg-white rounded-2xl py-10 px-25 w-fit">
            <h1 className="font-bold text-3xl mb-5 text-center text-purple-800">Contact Book Form</h1>
            <label htmlFor="name" className="font-semibold w-30 inline-block">Enter Name</label>:
            <input type="text" id="name" className="border-2 p-1 m-2 rounded-3xl" name="name" onChange={handleChange} value={contact.name} /><br />
            <label htmlFor="mobile" className="font-semibold w-30 inline-block">Mobile No</label>:
            <input type="text" id="mobile" className="border-2 p-1 m-2 rounded-3xl" name="mobile" onChange={handleChange} value={contact.mobile} /><br />
            <label htmlFor="email" className="font-semibold w-30 inline-block">Enter Email</label>:
            <input type="email" id="email" className="border-2 p-1 m-2 rounded-3xl" name="email" onChange={handleChange} value={contact.email} /><br />
            <input type="submit" className="bg-purple-800 text-white font-bold w-40 p-2 rounded-2xl block mx-auto mt-8 " value="Save Contact"/>
            
        </form>
      
        </div>
        {data.length>0?<h1 className="font-bold text-3xl text-center text-white">Contact List</h1>:""}
        <div className="flex flex-wrap justify-center gap-8 p-15">
                 {
            data.map((e,i)=>(
                <div key={i} className="bg-white w-60 p-4 rounded-3xl">
                    <h1 className="font-bold text-center">Contact:{i+1}</h1>
                    <p> <span className="font-semibold w-20 inline-block"> Name</span>: {e.name}</p>
                    <p> <span className="font-semibold w-20 inline-block"> Mobile</span>: {e.mobile}</p>
                    <p> <span className="font-semibold w-20 inline-block"> Email</span>: {e.email}</p>
                </div>
            ))
        }
        </div>
    </div>
    </>
  )
}

export default Contact