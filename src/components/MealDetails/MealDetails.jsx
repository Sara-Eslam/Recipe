import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import GetAllCategories from '../GetAllCategories/GetAllCategories'
import logo from '../../assets/logo-BfNap0Pe.png'
import { FaYoutube } from "react-icons/fa";
import { GiMeal } from "react-icons/gi";
import { AiOutlineGlobal } from "react-icons/ai";
import axios from 'axios';
import Footer from '../Footer/Footer';
import { NavLink} from 'react-router-dom'
export default function MealDetails() {
    const [meal, setmeal] = useState();
    let navigate=useNavigate();
    let {id}=useParams();
    async function getMealDetails(){
        
        const {data}=await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        if(!data.meals){
            navigate("/");
            return
        }
        console.log(data.meals[0]);
        setmeal(data.meals[0])
        
    }
useEffect(()=>{
    getMealDetails()

},[id])// execute once for each unique id

    
    return (<>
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

        {/* page content */}

        <div className=" md:ml-64 px-4 md:px-8 mt-8 mb-16 font-[cursive]">
            <div className="flex flex-col lg:flex-row gap-10">

                {/* LEFT */}
                <div className="w-full lg:w-1/3 text-center lg:text-left">
                    <h2 className="pacifico-regular text-4xl md:text-5xl">
                        {meal?.strMeal}
                    </h2>

                    <div className="mx-auto lg:mx-0 mt-4 w-[280px] h-[280px] md:w-[350px] md:h-[350px] rounded-2xl bg-black overflow-hidden">
                        <img src={meal?.strMealThumb} className="w-full h-full object-cover" alt="" />
                    </div>

                    <div className="flex justify-center  gap-4 mt-6">
                        <button className="bg-[#DC2626] text-white rounded-2xl px-4 py-2">
                            <a href={meal?.strYoutube} target='_blank'><FaYoutube className="inline mr-1" /> youtube</a>
                        </button>
                        <button className="bg-[#21BA75] text-white rounded-2xl px-4 py-2">
                            <a href={meal?.strSource} target='_blank'><AiOutlineGlobal className="inline mr-1" /> source</a>

                        </button>
                    </div>
                </div>

                {/* MIDDLE */}
                <div className="w-full lg:w-1/3 mt-4 lg:mt-20 text-center lg:text-left">
                    <p className="text-sm md:text-base leading-relaxed">
                        {meal?.strInstructions}
                    </p>
                </div>

                {/* RIGHT */}
                <div className="w-full lg:w-1/3 mt-6 overflow-x-auto">
                    <div className="rounded-xl border bg-neutral-secondary-soft p-3 min-w-[280px]">
                        <table className="w-full text-sm text-left">
                            <thead className="border-b">
                                <tr>
                                    <th className="px-4 py-3 font-bold text-black text-xl">
                                        Ingredients
                                    </th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: 20 }).map((_, i) => {
                                    const ingredient = meal?.[`strIngredient${i + 1}`]
                                    const measure = meal?.[`strMeasure${i + 1}`]
                                    if (!ingredient || ingredient.trim() === "") return null;
                                    return <tr key={i}>
                                        <td className="px-4 py-3">{ingredient} :</td>
                                        <td className="px-4 py-3">{measure}</td>
                                    </tr>
                                })}


    </tbody>
</table>
</div>
</div>
</div>
</div>

</>
)
}
