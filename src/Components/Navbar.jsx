import React from "react";
import {Link,useNavigate} from "react-router-dom"
import "./Navbar.css"
import { useAuth } from "../Context/Authcontext";



const Navbar = ()=>{
const navigate = useNavigate();
const {isAuthenticated,currentUser, logout} = useAuth()
const handleLogout = ()=>{
      logout();
        navigate("/login")
}

    return(<nav>
        <div className="logo">MyDashboard</div>

  {isAuthenticated ? (<ul>
     <Link to="/"><li>Home</li></Link>
            <Link  to="/about"><li>About</li></Link>
             <Link to="/dashboard"><li>Dashboard</li></Link>
             {currentUser?.role === "admin" && <Link to="/admin"><li>AdminPanel</li></Link>}
             <Link> <li onClick={handleLogout}>Logout</li></Link>

  </ul>) : (<ul>
     <Link to="/"><li>Home</li></Link>
            <Link to="/about"><li>About</li></Link>
            <Link to="/signup"><li>Sign Up</li></Link>
            <Link  to="/login"><li>Login</li></Link>
  </ul>)  }
       
    </nav>
    )
}

export default Navbar