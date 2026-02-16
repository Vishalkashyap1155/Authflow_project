import { useContext, createContext,useState, react, useEffect} from "react";

const Authcontext = createContext(null)

export const AuthProvider = ({children})=>{
    const [currentUser, setCurrentUser] = useState(()=>{
        const userStoreData = JSON.parse(localStorage.getItem("currentUser"));
        return userStoreData ? userStoreData : null;
    })
    
const [isAuthenticated , setIsAuthenticated] = useState(()=>{
    return localStorage.getItem("isAuthenticated") === "true";
});

const updateUser=(updateCurrentUserData)=>{
    setCurrentUser(updateCurrentUserData);
    localStorage.setItem("currentUser", JSON.stringify(updateCurrentUserData))
}


const login =(userData)=>{
    localStorage.setItem("isAuthenticated", "true");
    console.log(userData)
    localStorage.setItem("currentUser",JSON.stringify(userData))
    setCurrentUser(userData);
    setIsAuthenticated(true);
}

const logout = ()=>{
    setIsAuthenticated(false)
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("currentUser")
    alert("logout successfully")
}

return(<>
<Authcontext.Provider value={{isAuthenticated, login, logout,currentUser,updateUser}}>
{children}
</Authcontext.Provider>
</>)
}

export const useAuth=()=>{
    return useContext(Authcontext)
}

export default Authcontext