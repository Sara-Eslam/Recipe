import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function IngredMeals() {
    const {ingrediantName}=useParams();
     const [meals, setmeals] = useState();
            
            async function getIngredMeals(){
              const {data} =await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingrediantName}`)
              console.log(data.meals);
              setmeals(data.meals)
              
            }
         
          useEffect(() => {
            getIngredMeals();
          }, [ingrediantName]);
  return (
     <div className=' w-[80%] md:mx-[280px] mt-[100px] ms-[70px] pe-[100px]'>
          <div className="grid xl:grid-cols-4 md:grid-cols-2 lg:grid-cols-3 grid-cols-1 mb-8 gap-x-5 gap-y-20   md:mb-24">
              {meals?.map((meal)=>{
                return <figure key={meal.idMeal} className=" md:h-[250px] h-[200px] relative flex flex-col items-center justify-center  text-center group rounded-3xl bg-white hover:scale-105 duration-200 hover:shadow-2xl hover:shadow-black-100 p-3">
                  <div className=''> <img className=" absolute top-[-20%] start-[50%] -translate-x-[50%] rounded-full md:w-32 md:h-32 lg:w-40 lg:h-40  w-[100px] h-[100px]  duration-700 ease-in-out group-hover:rotate-[360deg]" src={meal.strMealThumb} alt="profile picture"/></div>
                  <figcaption className="flex items-center justify-center mt-2">
                      <div className=" text-center mb-10  ms-2 mt-[100px] font-[cursive] font-[700]">
                          <p className=" md:mt-5  text-heading "> {meal.strMeal}</p>
                          <Link to={`/mealdetails/${meal?.idMeal}`}><button className="text-white bg-[#21BA75] p-2 rounded-2xl mt-4 cursor-pointer"  >View Recipe</button></Link>
                      </div>
                  </figcaption>    
              </figure>
              })}
    
          </div>
        </div>
  )
}
