import React from 'react'
import { useAuth } from '../Context/Authcontext'
import { Navigate } from 'react-router-dom'



const AdminRoute = ({children}) => {
    const {currentUser,isAuthenticated} = useAuth()

    if(!isAuthenticated){
        return <Navigate to = "/login"/>
    }


    if( !currentUser ||currentUser.role !== "admin"){
          alert("Access denied")
        return <Navigate to = "/dashboard"/>
    }

  return children
}

export default AdminRoute
