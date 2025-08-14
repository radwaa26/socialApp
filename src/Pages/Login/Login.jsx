import axios from 'axios';
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { data, useNavigate } from 'react-router';
import { zodResolver } from "@hookform/resolvers/zod"
import * as zod from "zod"
import toast from 'react-hot-toast'
import { UserContext } from '../Context/UserContext';

export default function Login() {
   let {getUserData}=useContext(UserContext)
  const schema =zod.object({
    email:zod.string().nonempty("email is required").regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,"invaild email"),
    password:zod.string().nonempty("password is required").regex(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/," password must contain Minimum eight characters, at least one letter, one number and one special character:"),
  
  })
  let navg =useNavigate()
   let {register,handleSubmit,formState:{errors}} =useForm({
    resolver:zodResolver(schema)
   })
 async function getData(value) {
    console.log(value);
     let response= await axios.post("https://linked-posts.routemisr.com/users/signin",value).catch((err)=>{
      console.log(err);
      toast.error(err.response.data.error)
    })
    console.log(response);
    if(response?.data?.message == "success") {
      localStorage.setItem("token",response.data.token)
      toast.success("login success")
      getUserData()
      navg('/')
     
    }
  }
  
  return (
    <div className='py-5'>
      <h1 className='text-center font-bold text-2xl text-gray-600'>login</h1>
<form  onSubmit={handleSubmit(getData)}  className="max-w-1/2 mx-auto">
 
  <div className="mb-5">
    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
    <input type="email"   {...register("email")}  id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="enter your email"  />
    {errors.email && <p className='text-red-700'>{errors.email.message}</p>}
  </div>
  <div className="mb-5">
    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Password</label>
    <input  {...register("password")} type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your password" />
    {errors.password && <p className='text-red-700'>{errors.password.message}</p>}
  </div>
  
  

 
 

  
  <button type="submit" className="text-white bg-blue-700 my-4
   hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 
   font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center
    dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">login</button>
</form>


    </div>
  )
}
