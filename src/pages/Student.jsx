import { useState } from "react"

const Student = () => {
    const [student,setStudent]=useState({name:"",age:"",course:"",city:""})
    const [data, setData] = useState(JSON.parse(localStorage.getItem("data")) || []);
    const handleChange=(e)=>{
        setStudent({...student,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(student.name==""||student.age==""||student.course=="" || student.city=="")
        {
            alert("Enter All the Details")
            return
        }
        const local=JSON.parse(localStorage.getItem("student"))||[]
        local.push(student)
        localStorage.setItem("student",JSON.stringify(local))
        setData(local);
        setStudent({name:"",age:"",course:"",city:""})
        


    }
  return (
    <>
    <div className="bg-purple-800  min-h-screen">
        <div className="flex justify-center p-20">
                  <form onSubmit={handleSubmit} className="bg-white rounded-2xl py-10 px-25 w-fit">
            <h1 className="font-bold text-3xl mb-5 text-center text-purple-800">Student Register Form</h1>
            <label htmlFor="name" className="font-semibold w-30 inline-block">Enter Name</label>:
            <input type="text" id="name" className="border-2 p-1 m-2 rounded-3xl" name="name" onChange={handleChange} value={student.name} /><br />
            <label htmlFor="age" className="font-semibold w-30 inline-block">Enter Age</label>:
            <input type="text" id="age" className="border-2 p-1 m-2 rounded-3xl" name="age" onChange={handleChange} value={student.age} /><br />
            <label htmlFor="course" className="font-semibold w-30 inline-block">Enter Course</label>:
            <input type="text" id="course" className="border-2 p-1 m-2 rounded-3xl" name="course" onChange={handleChange} value={student.course} /><br />
            <label htmlFor="city" className="font-semibold w-30 inline-block">Enter City</label>:
            <input type="text" id="city" className="border-2 p-1 m-2 rounded-3xl" name="city" onChange={handleChange} value={student.city} /><br />
            <input type="submit" className="bg-purple-800 text-white font-bold w-40 p-2 rounded-2xl block mx-auto mt-8 " value="Register"/>
            
        </form>
      
        </div>
        {data.length>0?<h1 className="font-bold text-3xl text-center text-white">Registered Students</h1>:""}
        <div className="flex flex-wrap justify-center gap-8 p-15">
                 {
            data.map((e,i)=>(
                <div key={i} className="bg-white w-60 p-4 rounded-3xl">
                    <h1 className="font-bold text-center">Student:{i+1}</h1>
                    <p> <span className="font-semibold w-13 inline-block"> Name</span>: {e.name}</p>
                    <p> <span className="font-semibold  w-13 inline-block"> Age</span>: {e.age}</p>
                    <p> <span className="font-semibold w-13 inline-block"> Course</span>: {e.course}</p>
                    <p> <span className="font-semibold w-13 inline-block"> City</span>: {e.city}</p>
                </div>
            ))
        }
        </div>
         
      
       
    </div>
    </>
  )
}

export default Student