import Home from "../pages/Home"
import{Routes,Route,BrowserRouter} from "react-router-dom"
import Student from "../pages/Student"
import Employee from "../pages/Employee"
import Product from "../pages/Product"
import User from "../pages/User"
import Contact from "../pages/Contact"
import Navbar from "../component/Navbar"
const AppRoutes = () => {
  return (
    <>
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="/student" element={<Student/>}></Route>
            <Route path="/employee" element={<Employee/>}></Route>
            <Route path="/product" element={<Product/>}></Route>
            <Route path="/user" element={<User/>}></Route>
            <Route path="/contact" element={<Contact/>}></Route>
        </Routes>
      
      </BrowserRouter>
        
    </div>
    </>
  )
}

export default AppRoutes