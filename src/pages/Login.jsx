import React, { useContext } from 'react'
import logo from "../assets/logo.svg"
import { useState } from 'react'
import {useNavigate} from "react-router-dom"
import axios from 'axios'
import { authDataContext } from '../context/authContext'
function Signup() {
    let [show,setShow]=useState(false)
    let {serverUrl}=useContext(authDataContext)
    let navigate=useNavigate()
    let[email,setEmail ]=useState("")
    let [password,setPassword]=useState("")
    let [loading , setloading]=useState("")
    let [err,seterr]=useState("")

    const handleSignup= async (e)=>{
      e.preventDefault()
      setloading(true)
try {

  let result= await axios.post(serverUrl+"/api/auth/login",{
    email,password
  },{
    withCredentials:true
  })
  console.log(result)
  setloading(false)
  seterr("")
} catch (error) {
  seterr(error.response.data.message)
  setloading(false)
}
    }
  return (
    <div className='w-full h-screen bg-white flex flex-col items-center justify-start gap-[10px]'>
        <div className='lg:p-[35px] p-[30px] w-full h-[80px] flex items-center'>
            <img src={logo} alt=''/>
        </div>
      <form className='w-[90%] max-w-[400px] h-[600px] md:shadow-xl flex flex-col p-[15px] justify-center  gap-[10px]' onSubmit={handleSignup}>
        <h1 className=" text-gray-800 font-semibold text-[30px] mb-[30px]">Login</h1>
       
        <input type='email' placeholder='Email' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <div className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] rounded-md relative'>
            <input type={show?"text":"Password"} placeholder='Password' required className='w-full h-full border-none border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <span className='absolute right-[20px] top-[10px] text-blue-600 font-semibold cursor-pointer' onClick={()=>setShow(prev=>!prev)}>
               {show?"hidden":"show"}
            </span>
            </div> 
        {err && <p className='text-center text-red-500'>
          {err}
          </p>}
        <button className='w-[100%] h-[50px] font-semibold text-white bg-blue-600 rounded-full mt-[20px] cursor-pointer'disabled={loading}>{loading?"loading..":"Login"}</button>
        <p className=' text-center cursor-pointer' onClick={()=>navigate("/signup")}>Want to Create a new account? <span className='text-blue-600'>Sign up</span></p>
      </form>
    </div>
  )
}

export default Signup
