import React from "react"
import { useForm } from 'react-hook-form'
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../Context/Authcontext"



const Login = () => {
    const [error, setError] = useState("")
    const { login } = useAuth();
    const navigate = useNavigate()
    const {
        register,
        watch,
        reset,
        formState: { errors, isSubmitting },
        handleSubmit
    } = useForm();

    const delay = (ms)=>{
        return new Promise ((res)=>{
            setTimeout(res,ms)
        })
    }


    const onSubmit = async (data) => {
        await delay(1200);
        const users = JSON.parse(localStorage.getItem("authflow_users")) || [];
        console.log(users)

        const userIndexfind = users.findIndex(user=>{
            return data.username === user.username && data.password === user.password;
        })

        if(userIndexfind === -1){
                  return setError("Invalid credentials")
        }

        users[userIndexfind].loginCount = (users[userIndexfind].loginCount || 0) + 1;

        localStorage.setItem("authflow_users",JSON.stringify(users))

        const matchedUser = users[userIndexfind];

        localStorage.setItem("lastLogin", new Date().toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        }));

        login(matchedUser);

        // navigate("/dashboard")

          // 🚀 Open dashboard in a new tab instead of navigating current tab
    window.open("/dashboard", "_blank");
reset();
    }



    return (<>

        <div className="logincontainer credential-de">
            <h1>Login Here</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div className="inputs-container">

                    <div className="input-desgin">
                        <input placeholder="User Name" type="text" {...register("username", {
                            required: "This field is mandatory",
                            minLength: {
                                value: 3,
                                message: "Minimum length should me Three character"
                            }
                        })} />

                        <p className="error-msg"> {errors.username && `${errors.username.message}`}</p>
                    </div>




                    <div className="input-desgin">
                        <input placeholder="Password" type="password" {...register("password", {
                            required: "This field is mandatory",
                            minLength: {
                                value: 6,
                                message: "Minimum length should me six character"
                            }
                        })} />

                        <p className="error-msg">  {errors.password && `${errors.password.message}`}</p>
                    </div>

                </div>

                <button disabled={isSubmitting} type="submit">{isSubmitting ? "Login.." : "Login"}</button>

                <div><p>Sign up? <Link to="/signup">here</Link></p></div>

            </form>

            {isSubmitting && <p>Loading....</p>}

            {error && <p className="error-msg">{error}</p>}

        </div>

    </>)
}

export default Login