import React from 'react'
import logo from "../assets/logo.svg"
import { useState } from 'react'
import {useNavigate} from "react-router-dom"
import { useContext } from 'react'
import { authDataContext } from '../context/authContext'
import axios from "axios"
function Signup() {
    let [show,setShow]=useState(false)
    let {serverUrl} =useContext(authDataContext)
   
    let navigate=useNavigate()
    let [firstName,setFirstName]=useState("")
    let [lastName,setLastName]=useState("")
    let [userName,setUserName]=useState("")
    let [email,setEmail]=useState("")
    let [password,setPassword]=useState("")
    let [loading,setLoading]=useState("")
    let [err,setErr]=useState("")
    const handleSignup = async (e)=>{
      e.preventDefault()
      setLoading(true)
      try {
        let result = await 
        axios.post(serverUrl + "/api/auth/signup", {
          firstName,lastName,userName,email,password
        },{
          withCredentials:true

        }
      )
console.log(result);
setLoading(false)

      } catch (error) {
        setErr(error.response.data.message);
        setLoading(false)
      }
    }
  return (
    <div className='w-full h-screen bg-white flex flex-col items-center justify-start gap-[10px]'>
        <div className='lg:p-[35px] p-[30px] w-full h-[80px] flex items-center'>
            <img src={logo} alt=''/>
        </div>
      <form className='w-[90%] max-w-[400px] h-[600px] md:shadow-xl flex flex-col p-[15px] justify-center  gap-[10px]'onSubmit={handleSignup}>
        <h1 className=" text-gray-800 font-semibold text-[30px] mb-[30px]">Signup</h1>
        <input type='text' placeholder='Firstname' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'value={firstName} onChange={(e)=>setFirstName(e.target.value)}/>
        <input type='text' placeholder='Lastname' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'value={lastName} onChange={(e)=>setLastName(e.target.value)}/>
        <input type='text' placeholder='Username' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'value={userName} onChange={(e)=>setUserName(e.target.value)}/>
        <input type='email' placeholder='Email' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <div className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] rounded-md relative'>
            <input type={show?"text":"Password"} placeholder='Password' required className='w-full h-full border-none border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <span className='absolute right-[20px] top-[10px] text-blue-600 font-semibold cursor-pointer' onClick={()=>setShow(prev=>!prev)}>
               {show?"hidden":"show"}
            </span>
            </div> 
        {err && <p className='text-center text-red-500'>
          {err}
          </p>}
        <button className='w-[100%] h-[50px] font-semibold text-white bg-blue-600 rounded-full mt-[20px] cursor-pointer'disabled={loading}>{loading?"loading..":"Signup"}</button>
        <p className=' text-center cursor-pointer' onClick={()=>navigate("/login")}>Already have an account? <span className='text-blue-600'>Sign in</span></p>
      </form>
    </div>
  )
}

export default Signup
