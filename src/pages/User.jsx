import { useState } from "react"

const User = () => {
    const [user,setUser]=useState({username:"",email:"",password:""})
    const [data, setData] = useState(JSON.parse(localStorage.getItem("user")) || []);
    const handleChange=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(user.username==""||user.email==""||user.password=="")
        {
            alert("Enter All the Details")
            return
        }
        const local=JSON.parse(localStorage.getItem("user"))||[]
        local.push(user)
        localStorage.setItem("user",JSON.stringify(local))
        setData(local);
        setUser({username:"",email:"",password:""})
    }
  return (
    <>
    <div className="bg-purple-800  min-h-screen">
        <div className="flex justify-center p-20">
                  <form onSubmit={handleSubmit} className="bg-white rounded-2xl py-10 px-25 w-fit">
            <h1 className="font-bold text-3xl mb-5 text-center text-purple-800">User Registration Form</h1>
            <label htmlFor="username" className="font-semibold w-30 inline-block">Username</label>:
            <input type="text" id="username" className="border-2 p-1 m-2 rounded-3xl" name="username" onChange={handleChange} value={user.username} /><br />
            <label htmlFor="email" className="font-semibold w-30 inline-block">Enter Email</label>:
            <input type="email" id="email" className="border-2 p-1 m-2 rounded-3xl" name="email" onChange={handleChange} value={user.email} /><br />
            <label htmlFor="password" className="font-semibold w-30 inline-block">Password</label>:
            <input type="password" id="password" className="border-2 p-1 m-2 rounded-3xl" name="password" onChange={handleChange} value={user.password} /><br />
            <input type="submit" className="bg-purple-800 text-white font-bold w-40 p-2 rounded-2xl block mx-auto mt-8 " value="Register"/>
            
        </form>
      
        </div>
        {data.length>0?<h1 className="font-bold text-3xl text-center text-white">Registered Users</h1>:""}
        <div className="flex flex-wrap justify-center gap-8 p-15">
                 {
            data.map((e,i)=>(
                <div key={i} className="bg-white w-100 p-4 rounded-3xl">
                    <h1 className="font-bold text-center">User:{i+1}</h1>
                    <p> <span className="font-semibold w-20 inline-block"> Username</span>: {e.username}</p>
                    <p> <span className="font-semibold w-20 inline-block"> Email</span>: {e.email}</p>
                    <p> <span className="font-semibold w-20 inline-block"> Password</span>: {e.password}</p>
                </div>
            ))
        }
        </div>
    </div>
    </>
  )
}

export default User