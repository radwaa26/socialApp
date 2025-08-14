import React from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router'
import Layout from './Components/Layout/Layout'
import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import Notfound from './Components/Notfound/Notfound'
import Home from './Pages/Home/Home'
import { Toaster } from 'react-hot-toast'
import PostDetails from './Pages/PostDetails/PostDetails'
import { UserContextProvider } from './Pages/Context/UserContext'
import { ProtectedRouting } from './Pages/ProtectedRouting/ProtectedRouting'

import EditProfile from './Pages/EditProfile/EditProfile'

export default function () {
  const routes = createBrowserRouter([
    {path:"/",element:<Layout/>,children:[
      {index:true,element:<ProtectedRouting><Home/></ProtectedRouting> },
      {path:"/login",element:<Login/>},
      {path:"/register",element:<Register/>},
     
      {path:"/editprofile",element:<ProtectedRouting><EditProfile/></ProtectedRouting>},
      {path:"/postDetails/:id",element:<PostDetails/>},
      {path:"*",element:<Notfound/>},
    ]}

  ])
  return (
   
<>
<UserContextProvider>
<RouterProvider router={routes}/>
<Toaster/>
</UserContextProvider>


</>


  )
}
