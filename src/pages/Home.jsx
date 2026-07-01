import { useNavigate } from "react-router-dom"

const Home = () => {
    const navigate=useNavigate()

  return (
    <>
    <div className="bg-purple-800 min-h-screen flex justify-center items-center">
        <div className="bg-white rounded-3xl p-10 w-[500px] shadow-2xl">
            <h1 className="text-3xl font-bold text-center text-purple-800 mb-8">
                React Form Tasks
            </h1>

            <button onClick={()=>navigate("/student")} className="bg-purple-800 text-white font-semibold w-full p-3 rounded-3xl mb-4">
                Student Registration System
            </button>

            <button onClick={()=>navigate("/employee")} className="bg-purple-800 text-white font-semibold w-full p-3 rounded-3xl mb-4 ">
                Employee Management System
            </button>

            <button onClick={()=>navigate("/product")} className="bg-purple-800 text-white font-semibold w-full p-3 rounded-3xl mb-4 ">
                Product Management System
            </button>

            <button onClick={()=>navigate("/user")} className="bg-purple-800 text-white font-semibold w-full p-3 rounded-3xl mb-4 ">
                User Registration Form
            </button>

            <button onClick={()=>navigate("/contact")} className="bg-purple-800 text-white font-semibold w-full p-3 rounded-3xl ">
                Contact Book Application
            </button>
        </div>
    </div>
    </>
  )
}

export default Home



{/* <button>Course Enrollment Form</button>
    <button>Library Book Management</button>
    <button>Vehicle Registration System</button>
    <button>Hospital Patient Registration</button>
    <button>Job Application Portal</button> */}