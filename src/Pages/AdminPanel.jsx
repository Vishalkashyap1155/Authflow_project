import React from 'react'
import { useAuth } from '../Context/Authcontext'
import { Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const AdminPanel = () => {

    const { currentUser } = useAuth()
    const [users, setUsers] = useState([]);

    

    useEffect(() => {
        const allUsers = JSON.parse(localStorage.getItem("authflow_users"))
        setUsers(allUsers)
    }, [])

    const handleDelete = (id) =>{
        if(currentUser.id == id){
            alert("You cannot delete Your own Account")
            return;
        }
        if(confirm("Are You Sure want to Delete this user")){
            const filterUser = users.filter(user=> id != user.id)
            setUsers(filterUser);
            localStorage.setItem("authflow_users",JSON.stringify(filterUser));
        }
    }

       const handleMakeAdmin= (id) =>{
        if(confirm("Are You Sure want to Admin this user")){
            const updateUser = users.map(user=> id === user.id ? {...user, role:"admin"} : user)
            setUsers(updateUser);
            localStorage.setItem("authflow_users",JSON.stringify(updateUser));
        }
    }



    return (
        <div>
            <h1>Admin Panel</h1>
            <table border="1" cellPadding="8" >
                <tHead>
                    <tr>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </tHead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.role || "user"}</td>
                            <td>
                                {user.role !== "admin" && (
                                    <button onClick={() => handleMakeAdmin(user.id)}>Make Admin</button>
                                )}
                                <button onClick={() => handleDelete(user.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>


            </table>
        </div>
    )
}

export default AdminPanel
