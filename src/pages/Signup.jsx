import React from 'react'
import logo from "../assets/logo.svg"
import { useState } from 'react'
import {useNavigate} from "react-router-dom"
function Signup() {
    let [show,setShow]=useState(false)
    let navigate=useNavigate()
  return (
    <div className='w-full h-screen bg-white flex flex-col items-center justify-start gap-[10px]'>
        <div className='lg:p-[35px] p-[30px] w-full h-[80px] flex items-center'>
            <img src={logo} alt=''/>
        </div>
      <form className='w-[90%] max-w-[400px] h-[600px] md:shadow-xl flex flex-col p-[15px] justify-center  gap-[10px]'>
        <hi className=" text-gray-800 font-semibold text-[30px] mb-[30px]">Signup</hi>
        <input type='text' placeholder='Firstname' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'/>
        <input type='text' placeholder='Lastname' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'/>
        <input type='text' placeholder='Username' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'/>
        <input type='email' placeholder='Email' required className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'/>
        <div className='w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] rounded-md relative'>
            <input type={show?"text":"Password"} placeholder='Password' required className='w-full h-full border-none border-gray-600 text-gray-800 text-[18px] px-[20px] py-[10px] rounded-md'/>
            <span className='absolute right-[20px] top-[10px] text-blue-600 font-semibold cursor-pointer' onClick={()=>setShow(prev=>!prev)}>
               {show?"hidden":"show"}
            </span>
            </div> 
        
        <button className='w-[100%] h-[50px] font-semibold text-white bg-blue-600 rounded-full mt-[20px] cursor-pointer'>Signup</button>
        <p className=' text-center cursor-pointer' onClick={()=>navigate("/login")}>Already have an account? <span className='text-blue-600'>Sign in</span></p>
      </form>
    </div>
  )
}

export default Signup
