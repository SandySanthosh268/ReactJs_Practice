import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Login = () => {
    let user =useParams();
    console.log(user);
    let navigate=useNavigate();
    let handleHome=()=>{
        navigate("/")
    }
    
  return (
    
    <div>
      <h1>Login Page - {user.UserName}</h1>
      <button onClick={handleHome}>go to home</button>
      
    </div>
  )
}

export default Login
