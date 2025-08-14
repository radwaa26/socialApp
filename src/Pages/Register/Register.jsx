import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form'
import {  useNavigate } from 'react-router';
import { zodResolver } from "@hookform/resolvers/zod"
import * as zod from "zod"
import toast from 'react-hot-toast';


export default function Register() {
const schema =zod.object({
  name:zod.string().nonempty("name is required").min(3,"min char is 3").max(20,"max char is 20"),
  email:zod.string().nonempty("email is required").regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,"invaild email"),
  password:zod.string().nonempty("password is required").regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/," password must contain Minimum eight characters, at least one letter, one number and one special character:"),
  rePassword:zod.string().nonempty("repassword is requrid"),
  gender:zod.string().regex(/^(male|female)$/,"choose from gender"),
   dateOfBirth:zod. coerce.date().refine((val)=>{
    let newDate =new Date().getFullYear()
    let datOfBirth = val.getFullYear()
    return newDate - datOfBirth >=20
   },"date of birth in vaild")


}).refine((data)=>{
  return data.password == data.rePassword
},{message:"password don't match repassword",
path:["rePassword"]
})



  let navg =useNavigate()
   let {register,handleSubmit,formState:{errors}} =useForm({
    resolver:zodResolver(schema)}
   )
   console.log(errors);
   
 async function getData(value) {
    console.log(value);
     let response= await axios.post("https://linked-posts.routemisr.com/users/signup",value).catch((err)=>{
      toast.error(err.response.data.error)
      console.log(err);
     
     
    })
    
    if(response?.data?.message == "success") {
      toast.success("Acount created")
      localStorage.setItem("token",response.data.token)
      navg('/login')
     
    }
  }
  
  return (
    <div>
      <h1 className='text-center font-bold text-2xl text-gray-600 '>Register</h1>
<form  onSubmit={handleSubmit(getData)}  className="max-w-1/2 mx-auto">
  <div className="mb-5">
    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Name</label>
    <input  {...register("name")}  type="text" id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="enter your name"  />
    {errors.name && <p className='text-red-700'>{errors.name.message}</p>}
  </div>
  <div className="mb-5">
    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
    <input type="email"   {...register("email")}  id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="enter your email"  />
    {errors.email && <p className='text-red-700'>{errors.email.message}</p>}
  </div>

  <div className="mb-5">
    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Password</label>
    <input  {...register("password")} type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your password"  />
    {errors.password&& <p className='text-red-700'>{errors.password.message}</p>}
  </div>
  
  <div className="mb-5">
    <label htmlFor="rePassword" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm password</label>
    
<input    {...register("rePassword")} type="password" id="repassword" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  />
{errors.rePassword && <p className='text-red-700'>{errors.rePassword.message}</p>}
  </div>
 

 
  <label htmlFor="gender" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Select an option</label>
  <select   {...register("gender")} id="gender" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
   
    <option value="male">Male</option>
    <option value="female">Female</option>
  
  </select>
  {errors.gender&& <p className='text-red-700'>{errors.gender.message}</p>}
  <div className="mb-5">
    <label htmlFor="dateOfBirth" className=" my-1 block mb-2 text-sm font-medium text-gray-900 dark:text-white">Enter Date of birth</label>
    <input {...register("dateOfBirth")} type="date" id="dateOfBirth" className="bg-gray-50 border border-gray-300
     text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5
      dark:bg-gray-700 dark:border-gray-600
       dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500
        dark:focus:border-blue-500"  />
         {errors.dateOfBirth&& <p className='text-red-700'>{errors.dateOfBirth.message}</p>}
  </div>

  <button type="submit" className="text-white bg-blue-700 my-4
   hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 
   font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center
    dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Register</button>
</form>


    </div>
  )
}
