import { useState } from "react"
//  Employee Name, Employee ID, Department, Salary
const Employee = () => {
    const [employee,setEmployee]=useState({name:"",id:"",department:"",salary:""})
    const [data, setData] = useState(JSON.parse(localStorage.getItem("data")) || []);
    const handleChange=(e)=>{
        setEmployee({...employee,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(employee.name==""||employee.id==""||employee.department=="" || employee.salary=="")
        {
            alert("Enter All the Details")
            return
        }
        const local=JSON.parse(localStorage.getItem("employee"))||[]
        local.push(employee)
        localStorage.setItem("employee",JSON.stringify(local))
        setData(local);
        setEmployee({name:"",id:"",department:"",salary:""})
        


    }
  return (
    <>
    <div className="bg-purple-800  min-h-screen">
        <div className="flex justify-center p-20">
                  <form onSubmit={handleSubmit} className="bg-white rounded-2xl py-10 px-25 w-fit">
            <h1 className="font-bold text-3xl mb-5 text-center text-purple-800">Employee Management Form</h1>
            <label htmlFor="name" className="font-semibold w-35 inline-block">Enter Name</label>:
            <input type="text" id="name" className="border-2 p-1 m-2 rounded-3xl" name="name" onChange={handleChange} value={employee.name} /><br />
            <label htmlFor="age" className="font-semibold w-35 inline-block">Enter ID</label>:
            <input type="text" id="id" className="border-2 p-1 m-2 rounded-3xl" name="id" onChange={handleChange} value={employee.id} /><br />
            <label htmlFor="department" className="font-semibold w-35 inline-block">Enter Department</label>:
            <input type="text" id="department" className="border-2 p-1 m-2 rounded-3xl" name="department" onChange={handleChange} value={employee.department} /><br />
            <label htmlFor="salary" className="font-semibold w-35 inline-block">Enter Salary</label>:
            <input type="text" id="salary" className="border-2 p-1 m-2 rounded-3xl" name="salary" onChange={handleChange} value={employee.salary} /><br />
            <input type="submit" className="bg-purple-800 text-white font-bold w-40 p-2 rounded-2xl block mx-auto mt-8 " value="Register"/>
            
        </form>
      
        </div>
        {data.length>0?<h1 className="font-bold text-3xl text-center text-white">Registered Students</h1>:""}
        <div className="flex flex-wrap justify-center gap-8 p-15">
                 {
            data.map((e,i)=>(
                <div key={i} className="bg-white w-60 p-4 rounded-3xl">
                    <h1 className="font-bold text-center">Student:{i+1}</h1>
                    <p> <span className="font-semibold w-22 inline-block"> Name</span>: {e.name}</p>
                    <p> <span className="font-semibold w-22 inline-block"> ID</span>: {e.id}</p>
                    <p> <span className="font-semibold w-22 inline-block"> Department</span>: {e.department}</p>
                    <p> <span className="font-semibold w-22 inline-block"> Salary</span>: {e.salary}</p>
                </div>
            ))
        }
        </div>
         
      
       
    </div>
    </>
  )
}

export default Employee