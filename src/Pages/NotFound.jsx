import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import "./pageNotfound.css"

const NotFound=()=>{
    const navigate = useNavigate();
    const handleHomePage = ()=>{
        navigate("/")
    }

    return(<>
    <div className="pageNotfound">
        <div>
                   <h1>Page Not Found</h1>

        <p>Content not available right now. Please check again later.</p>
        <button onClick={handleHomePage}>&lt; &lt; Home Page</button>
        </div>
 
    </div>
    </>)
}

export default NotFound