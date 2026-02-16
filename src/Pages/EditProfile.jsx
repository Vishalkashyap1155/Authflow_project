import React from "react";
import "./EditProfile.css"
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useAuth } from "../Context/Authcontext";
import { Navigate, useNavigate } from "react-router-dom";

const EditProfile = () => {
    const { isAuthenticated, currentUser, updateUser } = useAuth();

    const [preview, setPreview] = useState(currentUser?.photo ||null)
    const { register, watch, formState: { errors, isSubmitting }, handleSubmit, reset } = useForm({
        defaultValues :{
            gender : currentUser?.gender || "",
            firstName : currentUser?.firstName || "",
            lastName : currentUser?.lastName || "",
            email: currentUser?.email|| "", 
            phone: currentUser?.phone|| "", 
            dob: currentUser?.dob|| "", 
            address: currentUser?.address|| "", 
            city: currentUser?.city|| "", 
            state: currentUser?.state|| "",  
        }
    });


    

    const delay =(ms)=>{
        return new Promise (res=> setTimeout(res,ms))
    }

    const onSumbit = async (data) => {
        await delay(1200);
        alert("your data saved successfully")
        const users = JSON.parse(localStorage.getItem("authflow_users")) || [];

        const updatedUsers = users.map(user=>{
            return user.id === currentUser.id ? {...user, ...data, photo: preview} : user
        })

        localStorage.setItem("authflow_users", JSON.stringify(updatedUsers));

        const updateCurrentUserData = {...currentUser, ...data, photo:preview};

        updateUser(updateCurrentUserData);


        console.log(data)
    }

    const handlephotochange = (e) => {
        const file = e.target.files[0]
        if (!file) return;

        const imageUrl = URL.createObjectURL(file)
        setPreview(imageUrl);
    }

    const navigate = useNavigate();

    const handleBackBtn = (e)=>{
        navigate("/dashboard")
    }

 



const handleCancel = ()=>{
    reset(currentUser);
    setPreview(currentUser.photo || null);
    console.log(currentUser)
    navigate("/dashboard")
}

    return (<>
        <section className="editProfile">
            <h1>Edit Profile</h1>
 {isSubmitting && <div className="handle-loader">Your data is Saving......</div>}
            <div className="info-container">

                <div className="left-container photo-container">
                    <div className="img-container">
                        <img alt="profile" className="profile-photo" src={preview || "https://www.shutterstock.com/image-vector/vector-flat-illustration-grayscale-avatar-600nw-2264922221.jpg"} />

                    </div>

                    <div className="inputnbtn">
                        <input placeholder="Update photo"  onChange={handlephotochange} type="file" accept="image/*" className="photo-input" />
                    </div>
                </div>

                <div className="update-detail-container">
                    <form onSubmit={handleSubmit(onSumbit)} >

                        <div className="inputs-container">

                            <div className="input-desgin">
                                <input value={currentUser.username || ""} disabled placeholder="User Name" type="text" {...register("username", {
                                    required: "This field is mandatory",
                                    minLength: {
                                        value: 3,
                                        message: "Minimum length should me Three character"
                                    }
                                })} />

                                <p className="error-msg"> {errors.username && `${errors.username.message}`}</p>
                            </div>

                            <div className="firstnlastName  sub-inputs-display-flex">

                                <div className="input-desgin">
                                    <input 
                                    name="firstName" 
                                    placeholder="First Name" 
                                    type="text" 
                                    {...register("firstName", {
                                        required: "This field is mandatory",
                                        minLength: {
                                            value: 2,
                                            message: "Minimum length should me two character"
                                        }
                                    })} />

                                    <p className="error-msg"> {errors.firstName && `${errors.firstName.message}`}</p>
                                </div>


                                <div className="input-desgin">
                                    <input 
                                    placeholder="Last Name" 
                                    type="text" 
                                    {...register("lastName", {
                                        required: "This field is mandatory",
                                        minLength: {
                                            value: 2,
                                            message: "Minimum length should me two character"
                                        }
                                    })} />

                                    <p className="error-msg"> {errors.lastName && `${errors.lastName.message}`}</p>
                                </div>
                            </div>

                            <div className="input-desgin">
                                <input 
                                placeholder="Enter Email Address" 
                                type="email" 
                                {...register("email", {
                                    required: "This field is mandatory",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Invalid email format"
                                    }
                                })} />

                                <p className="error-msg">  {errors.email && `${errors.email.message}`}</p>
                            </div>


                            <div className="input-desgin">
                                <input
                                 placeholder="Enter Mobile Number" 
                                 type="number" 
                                 {...register("phone", {
                                    required: "This field is mandatory",
                                    minLength: {
                                        value: 10,
                                        message: "Minimum length should be ten Number"
                                    },
                                    maxLength: {
                                        value: 10,
                                        message: "Maximum length should be ten Number"
                                    }
                                })} />

                                <p className="error-msg">  {errors.phone && `${errors.phone.message}`}</p>
                            </div>


                            <div className="input-desgin">

                                <div className="gendersndob">

                                    <div className="gender-selection">
                                        <div className="male gender"> 
                                             <label>
                                             <input  value="male" type="radio" {...register("gender", {
                                            required: "This field is mandatory",
                                        })} />
                                        Male 
                                        </label>
                                        </div>

                                        <div className="female gender"> 
                                            <label>
                                             
                                              <input value="female" type="radio" {...register("gender", {
                                            required: "This field is mandatory",
                                        })} />
                                         Female 
                                        </label>
                                        </div>

                                        <div className="other gender"> 

                                            <label>                                              
                                                <input value="other" type="radio" {...register("gender", {
                                            required: "This field is mandatory",
                                        })} />
                                         Other 
                                        </label>
                                        </div>

                                        <p className="error-msg"> {errors.gender && `${errors.gender?.message}`}</p>
                                    </div>

                                    <div className="dob-container">
                                        <div className="dob"> Date of Birth : <input
                                            max={
                                                new Date().toISOString().split("T")[0]
                                            }
                                            {...register("dob", {
                                                required: "this field is required"
                                            })}
                                            type="date" />
                                        </div>
                                        <p className="error-msg"> {errors.dob && `${errors.dob.message}`}</p>
                                    </div>

                                </div>






                            </div>


                            <div className="input-desgin">
                                <input
                                 placeholder="Address" type="text" {...register("address", {
                                    required: "This field is mandatory",
                                    maxLength: {
                                        value: 50,
                                        message: "Max length should be 50 character"
                                    }
                                })} />

                                <p className="error-msg">  {errors.address && `${errors.address.message}`}</p>
                            </div>

                            <div className="citynstate sub-inputs-display-flex">

                                <div className="input-desgin">
                                    <input
                                     placeholder="City" 
                                     type="text" 
                                     {...register("city", {
                                        required: "This field is mandatory"
                                    })} />
                                    <p className="error-msg">{errors.city && `${errors.city.message}`}</p>
                                </div>

                                <div className="input-desgin">
                                    <input
                                     placeholder="State" 
                                     type="text" 
                                     {...register("state", {
                                        required: "This field is mandatory"
                                    })} />
                                    <p className="error-msg">{errors.state && `${errors.state.message}`}</p>
                                </div>
                            </div>





                        </div>


                        <div className="buttons">
                            <button type="submit">Save</button>
                            <button type="button" onClick={handleCancel} >Cancel</button>
                        </div>

                    </form>
                </div>

            </div>

            <button className="backBtn" onClick={handleBackBtn}>Back</button>
        </section>

    </>)
}

export default EditProfile