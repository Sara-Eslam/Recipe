import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PiMapPinAreaFill } from "react-icons/pi";
import axios from 'axios';
export default function GetAllAreas() {
  const [areas, setareas] = useState();
  async function getAreas(){

    const {data}= await axios.get(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
    console.log(data.meals);
    setareas(data.meals)
    
  }
  useEffect(()=>{
    getAreas()
  },[])


  return (
     <div className='w-[80%] md:mx-[260px] mt-24 mx-auto'>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10 mb-24">

    {areas?.map((area,i)=>{return <Link to={`/area/${area.strArea}`} key={i}> 
    <figure  className="h-[250px] ms-5 flex flex-col items-center justify-center text-center rounded-3xl bg-white hover:scale-105 transition-transform duration-200 hover:shadow-2xl p-3">
      
      <div className='w-[100px] h-[100px] md:w-[100px] md:h-[100px]'>
        <PiMapPinAreaFill className='w-full h-full text-[#1D4ED8]' />
      </div>
      <figcaption className="mt-4">
        <p className="text-2xl md:text-3xl font-bold font-[cursive]">{area.strArea}</p>
      </figcaption>    

    </figure></Link>
    })}


   

  </div>
</div>

  )
}
