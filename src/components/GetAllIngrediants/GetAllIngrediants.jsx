import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
export default function GetAllIngrediants() {

    const [ingre, setingre] = useState();
  async function getIngre(){

    const {data}= await axios.get(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
    console.log(data.meals);
    setingre(data?.meals)
    
    
  }
  useEffect(()=>{
    getIngre()
  },[])



  return (
     <div className='w-[80%] md:mx-[260px] mt-24 mx-auto'>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-12 mb-24">
    
       {ingre?.slice(0,30).map((ingred,i)=>{
        return <Link key={i} to={`/ingrediant/${ingred.strIngredient}`}><figure className=" md:h-[250px] h-[200px] relative flex flex-col items-center justify-center  text-center group rounded-3xl bg-white hover:scale-105 duration-200 hover:shadow-2xl hover:shadow-black-100 p-3">
        <div className=''> <img className=" absolute top-[-20%] start-[50%] -translate-x-[50%] rounded-full md:w-27 md:h-27 lg:w-30 lg:h-30  w-[90px] h-[90px]  duration-700 ease-in-out group-hover:rotate-[360deg]" src={ingred.strThumb} alt="profile picture"/></div>
        <figcaption className="flex items-center justify-center mt-2">
            <div className=" text-center mb-10  ms-2 mt-[100px] font-[cursive] ">
                <p className=' text-2xl text-bold'>{ingred.strIngredient}</p>
                <p className=" md:mt-5   font-[100]  text-[18px]">{ingred.strDescription?.split(" ").slice(0,15).join(" ")} ...  </p>
            </div>
        </figcaption>    
    </figure></Link>
       })}
    
    
       
    
      </div>
    </div>
  )
}
