import React, { useState } from "react"
import { useForm } from "react-hook-form"
import {useNavigate} from "react-router-dom"
import { v4 as uuidv4 } from 'uuid';

import "./Signup.css"
const Signup = () => {
const navigate = useNavigate();
const [loading, setLoading] = useState(false);


    const {
        register,
        handleSubmit,
        watch,
        formState: { errors , isSubmitting}
    } = useForm();

    const delay = (ms)=>{
      return  new Promise((res,rej)=>{
            setTimeout(()=>{
                
               res()
            },ms)
        })
        
    }

    const onSubmit = async (data) => {
        
        await delay(1200);

        const updatedData = {...data, id :uuidv4(),role: "user" ,loginSince : new Date().toDateString("en-IN",{
         dateStyle: "medium" }) }
        const existingUsers = JSON.parse(localStorage.getItem("authflow_users"))|| [];
        const updatedUsers = [...existingUsers,updatedData]
        localStorage.setItem("authflow_users", JSON.stringify(updatedUsers))
        navigate("/login")
        console.log(updatedData)
    }

    const passowrd = watch("password")

    return (<>
        <div className="signupcontainer credential-de">
            <h1>SignUp Here</h1>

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
                <input placeholder="First Name" type="text" {...register("firstName", {
                    required: "This field is mandatory",
                    minLength: {
                        value: 2,
                        message: "Minimum length should me two character"
                    }
                })} />

               <p className="error-msg"> {errors.firstName && `${errors.firstName.message}`}</p>
</div>


  <div className="input-desgin">
                <input placeholder="Last Name" type="text" {...register("lastName", {
                    required: "This field is mandatory",
                    minLength: {
                        value: 2,
                        message: "Minimum length should me two character"
                    }
                })} />

               <p className="error-msg"> {errors.lastName && `${errors.lastName.message}`}</p>
</div>

  <div className="input-desgin">
                <input placeholder="Enter Email Address" type="email" {...register("email", {
                    required: "This field is mandatory",
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid email format"
                    }
                })} />

              <p className="error-msg">  {errors.email && `${errors.email.message}`}</p>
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

                <div className="input-desgin">
                    <input placeholder="Confirm Password" type="text" {...register("confirmPassword", {
                        required: "This field is mandatory",
                        validate: (value) => passowrd === value || "password is not matched"
                    })} />
                  <p className="error-msg">{errors.confirmPassword && `${errors.confirmPassword.message}`}</p>
                </div>
                </div>

                <button disabled= {isSubmitting}  type="submit">{isSubmitting ? "Saving" : "signup"}</button>

                {isSubmitting && <p>...Loading</p> }

            </form>
        </div>

    </>)
}

export default Signup