import React from "react";
import { useAuth } from "../Context/Authcontext"
import { useNavigate, Navigate } from "react-router-dom";

const Protectedroutes = ({children})=>{
const {isAuthenticated} = useAuth();

if(!isAuthenticated){
return <Navigate to= "/login"/>
}

return children

}

export default  Protectedroutes;