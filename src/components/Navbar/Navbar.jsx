import React, { useState } from 'react'
import GetAllCategories from '../GetAllCategories/GetAllCategories'
import logo from '../../assets/logo-BfNap0Pe.png'
import { NavLink} from 'react-router-dom'
import { GiMeal } from "react-icons/gi";


export default function Navbar() {
    const [open, setOpen] = useState(false)
  return (
    

    
<div>
<nav className=" w-full bg-[#F4F2EE]">
  <div className="px-3 py-3 lg:px-5 lg:pl-3">
    <div className="flex items-center  ps-10">
      <div className="flex items-center justify-start rtl:justify-end">
        <button data-drawer-target="top-bar-sidebar" data-drawer-toggle="top-bar-sidebar" aria-controls="top-bar-sidebar" type="button" className="sm:hidden text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm p-2 focus:outline-none">
            <span className="sr-only">Open sidebar</span>
            <svg className="w-8 h-8 mt-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h10"/>
   </svg>
         </button>
      </div>
      <div className='md:ms-[240px]  pacifico-regular ms-[20px] pt-5 w-[80%]
      bg-linear-to-r from-[#f3aa56] to-[#f2431b] bg-clip-text text-2xl md:text-4xl text-transparent md:pt-10'>
        Learn, Cook, Eat Your Food
      </div>
      
    
     
    </div>
      
  </div>
 
        <GetAllCategories/>
      
</nav>

<aside id="top-bar-sidebar" className="fixed top-0 left-0 z-60 w-64 h-full transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
   <div className="h-full px-3 py-4 overflow-y-auto bg-neutral-primary-soft border-e border-default">
      <NavLink to="/" className="">
         <img src={logo} className="h-[200px] w-[300px]" alt=" Logo" />
      </NavLink>
      <ul className="space-y-2 font-medium">
         <li className=' mt-7'>
            <NavLink to="/" className={({ isActive }) =>
        `flex items-center ps-4 text-[22px]  rounded-2xl p-1   ${
          isActive ? "bg-[#F29724] text-white shadow-lg shadow-[#f3b364] scale-105" : "text-black shadow-lg hover:shadow-[#fadbb6] duration-75 border-2 border-gray-200"
        }`
      }>
               <GiMeal />
               <span className="ms-3 font-[cursive] ">Meals</span>
            </NavLink>
         </li>
         <li className=' mt-7 '>
            <NavLink to="/ingrediants" className={({ isActive }) =>
        `flex items-center ps-4 text-[22px]  rounded-2xl p-1   ${
          isActive ? "bg-[#F29724] text-white shadow-lg shadow-[#f3b364] scale-105" : "text-black shadow-lg hover:shadow-[#fadbb6] duration-75 border-2 border-gray-200"
        }`
      }>
               <GiMeal />
               <span className=" ms-3 whitespace-nowrap font-[cursive]">Ingrediants</span>
               
            </NavLink>
         </li>
         <li className=' mt-7 '>
            <NavLink to="/areas" className={({ isActive }) =>
        `flex items-center ps-4 text-[22px]  rounded-2xl p-1   ${
          isActive ? "bg-[#F29724] text-white shadow-lg shadow-[#f3b364] scale-105" : "text-black shadow-lg hover:shadow-[#fadbb6] duration-75 border-2 border-gray-200"
        }`
      }>
               <GiMeal />
               <span className=" ms-3 whitespace-nowrap font-[cursive]">Areas</span>
               
            </NavLink>
         </li>
        
      </ul>
   </div>
</aside>


      
      
    </div>
  )
}
