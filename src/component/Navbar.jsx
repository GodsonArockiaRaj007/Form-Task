import { useNavigate } from "react-router-dom"

const Navbar = () => {
    const navigate = useNavigate()

  return (
    <>
        <div className="bg-purple-900 flex justify-between items-center px-10 py-5">
            <h1 className="text-3xl font-bold text-white">React Forms</h1>

            <div className="flex gap-5">
                <button onClick={()=>navigate("/")} className="bg-white text-purple-900 font-bold px-6 py-2 rounded-2xl">
                    Home
                </button>

                <button onClick={()=>navigate(-1)} className="bg-white text-purple-900 font-bold px-6 py-2 rounded-2xl">
                    Back
                </button>
            </div>
        </div>
    </>
  )
}

export default Navbar