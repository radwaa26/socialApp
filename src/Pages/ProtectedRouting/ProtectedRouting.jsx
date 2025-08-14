import { Navigate } from "react-router"
import Login from "../Login/Login"

 
 
 export function ProtectedRouting(props) {
    if(localStorage.getItem("token")){
        return props.children
    }
    else{
        return<Navigate to={'/login'}/>
    }
}