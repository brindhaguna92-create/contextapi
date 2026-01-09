import React, { useState } from 'react'
import { useContext } from 'react'
import { LoginContext } from '../contexts/LoginContext'
//import { useState } from 'react'

function Login() {
    const{name,setName,pwd,setPwd,setProfileInfo}=useContext(LoginContext)
   // const[name,setName]=useState("")
   // const[pwd,setPwd]=useState("")
   // const[profileinfo,setProfileInfo]=useState(false)
   const [error,setError]=useState("")
  const show=()=>{
 if(name==="Brindha"&& pwd==="admin@123")
  { 
         setProfileInfo(true)
         setError("")
  }
     else 
       setError ("Invalid user!!")
       }
  return (
    <div>
      <input type='text' onChange={(e)=>setName(e.target.value)} placeholder='enter your name'></input><br></br>
      <input type='password'  onChange={(e)=>setPwd(e.target.value)}placeholder='enter your password'></input><br></br>
<input type='button' value='Login' onClickCapture={()=>show()}></input><br></br>
<br></br>
{error && <p style={{color:'red'}}>{error}</p>}
{/*{(profileinfo&& "valid user:" +name+"!" )||"Invalid user!!"}*/}
    </div>

  )
}

export default Login
