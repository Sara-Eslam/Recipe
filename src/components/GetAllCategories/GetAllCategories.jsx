import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function GetAllCategories() {
    const [meals, setmeals] = useState(null);
    const navigate = useNavigate();
    
    async function getCategories(){
        const {data}= await axios.get(`https://www.themealdb.com/api/json/v1/1/list.php?c=list`)
        
        setmeals(data.meals)
        
    }
    useEffect(()=>{
        getCategories()
    },[])//this empty arr to run once

    return (
    <div className='ms-[30px] md:ms-[290px] w-[80%]'>

      {/* Mobile dropdown */}
      <div className="sm:hidden">
        <select className="block w-full px-3 py-2.5 rounded-base" onChange={(e) => navigate(`/category/${e.target.value}`)}>
          {meals?.map((meal)=>{return <option key={meal?.strCategory} value={meal.strCategory}> {meal?.strCategory}</option>})}
          
        
        </select>
      </div>

      {/* Desktop */}
      <ul className="hidden md:flex flex-wrap gap-3 text-1xl font-medium mt-10 w-[80%]">
        <li>
          <NavLink  to="/"  className={({ isActive }) =>
    `nav-link w-12 h-12 font-[cursive] rounded-full flex items-center justify-center shadow-sm border 
    ${isActive ? "bg-black text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`
  } > All
          </NavLink>
        </li>
            

            {meals?.map((meal)=>{return  <li key={meal.strCategory}>
          <NavLink
            to={`/category/${meal.strCategory}`}
  className={({ isActive }) =>
        `nav-link w-fit h-12 font-[cursive] rounded-full ms-5 flex items-center justify-center shadow-sm border p-5 
        ${isActive ? "bg-black text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`
      }            
          >
            {meal?.strCategory}
          </NavLink>
        </li>})}
      
      </ul>

    </div>
  )
}
