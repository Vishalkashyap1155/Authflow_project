import React from "react"
import { useAuth } from "../Context/Authcontext"
import {useNavigate} from "react-router-dom"
import './Dashboard.css'
import { IoKeyOutline } from "react-icons/io5";
import { TiTick } from "react-icons/ti";
import { FaRegCalendarDays } from "react-icons/fa6";
import { FaUser } from "react-icons/fa6";

const Dashboard = ()=>{
    const {logout,currentUser} = useAuth();
    const navigate = useNavigate()

    const handleLogout = ()=>{
       navigate("/login")
        logout();
       
    }

    const lastLogin = localStorage.getItem("lastLogin");

  
    const handleEditProfile = (e)=>{
      navigate("/editProfile")
    }
   

    return(<>
    <div className="dashboard-page">
 
            {<h1>Welcome Back, {currentUser.firstName}!</h1>}

            <p>Last Login :{lastLogin}</p>
  
    <p>Here’s your account overview.</p>

    <div className="cards">

        <div className="card">
            <div>
              <div className="icon"><IoKeyOutline className="dashboard-icon" /></div>
              <p>Total Logins</p>
              <p>{currentUser.loginCount}</p>
            </div>
        </div>

        <div className="card">
            <div>
              <div className="icon ">
                <TiTick className="dashboard-icon active" />
                </div>
              <p>Account Status</p>
              <p>Active</p>
            </div>
        </div>


        <div className="card">
            <div>
              <div className="icon">
                <FaRegCalendarDays className="dashboard-icon" />
                </div>
              <p>Member Since</p>
              <p>{currentUser.loginSince   }</p>
            </div>
        </div>


        <div className="card">
            <div>
              <div className="icon">
                <FaUser className="dashboard-icon" />
                </div>
              <p>Role</p>
              <p>{currentUser.role === "admin" ? "Admin Account" : "User Account"}</p>          
            </div>
        </div>

    </div>

    <div className="profile-Information">
        <h4>Profil Information</h4>
        <hr />

        <div className="profile-card">
            <p style={{textTransform:"capitalize"}}>Name : {currentUser.firstName + " " +currentUser.lastName} </p>
            <p>Email : {currentUser.email}</p>
            <p>Role : {currentUser.role === "admin" ? "Admin User": "Standard User"} </p>
            <div className="buttons">
                <button className="edleitProfi" onClick={handleEditProfile}>Edit Profile</button>
                <button className="logoutbtn" onClick={handleLogout} >Logout</button>
            </div>
        </div>
    </div>
    </div>


    </>)
}

export default Dashboard