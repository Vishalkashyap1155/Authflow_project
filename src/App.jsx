import { useEffect, useState } from 'react'
import Home from './Pages/Home'
import Login from './Pages/Login'
import About from './Pages/About'
import Dashboard from './Pages/Dashboard'
import { Route, Routes, Navigate, useNavigate } from "react-router-dom"
import Signup from './Pages/Signup'
import Navbar from './Components/Navbar'
import Protectedroutes from './Routes/Protectedroutes'
import { useAuth } from './Context/Authcontext'
import NotFound from './Pages/NotFound'
import './App.css'
import EditProfile from './Pages/EditProfile'
import AdminPanel from './Pages/AdminPanel'
import AdminRoute from './Routes/AdminRoute'

function App() {
  const [count, setCount] = useState(0)

  const { isAuthenticated } = useAuth()

  const navigate = useNavigate();

  //  useEffect(()=>{
  //     if(isAuthenticated){
  //     navigate("/dashboard")
  //   }
  //   },[])



  return (
    <>
      <Navbar />
      <main className='main-section'>


        <Routes>

          <Route
            path='/admin'
            element={
              <AdminRoute>
                <AdminPanel />
              </AdminRoute>

            }
          />


          <Route
            path='/'
            element={<Home />}
          />



          <Route
            path='/login'
            element={<Login />}
          />

          <Route
            path='*'
            element={<NotFound />}
          />

          <Route
            path='/about'
            element={<About />}
          />

          <Route
            path='/signup'
            element={<Signup />}
          />

          <Route
            path='/dashboard'
            element={
              <Protectedroutes>
                <Dashboard />
              </Protectedroutes>
            }
          />

          <Route
            path='/editprofile'
            element={
              <Protectedroutes>
                <EditProfile />
              </Protectedroutes>
            }
          />

        </Routes>
      </main>
    </>
  )
}


export default App
