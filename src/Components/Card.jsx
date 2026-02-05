import React, { useState } from 'react'
import { FaArrowRight } from "react-icons/fa";

const Card = () => {
    const [val,setval] = useState(false);
  return (
    <div className='h-screen w-full bg-zinc-50 flex justify-center items-center'>
      <div className='w-52 h-32 bg-zinc-300 rounded-md flex overflow-hidden relative'>
        <img className={`transition-transform duration-700 ease-in-out shrink-0 w-full h-full object-cover ${val === false ? "-translate-x-[0%]" : "-translate-x-[100%]" }`} src="https://images.unsplash.com/photo-1769571943198-3b25d2416344?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        <img className={`transition-transform duration-700 ease-in-out shrink-0 w-full h-full object-cover ${val === false ? "-translate-x-[0%]" : "-translate-x-[100%]"}` }src="https://images.unsplash.com/photo-1769251297393-8178b5988b08?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1OXx8fGVufDB8fHx8fA%3D%3D" alt="" />
        <span onClick={()=>setval(()=>!val)} className='absolute w-8 h-8 bg-[#dadada8b] bottom-[10%] left-[50%] transform -translate-x-[50%] -translate-y-[50%] flex items-center justify-center rounded-full'>
            <FaArrowRight size={".8em"} />
        </span>
      </div>
    </div>
  )
}

export default Card
