import React from 'react'
import logo from '../../assets/logo-BfNap0Pe.png'
export default function Footer() {
  return (
    <footer className='z-[70] bg-white w-full py-8 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 font-[cursive]'>
    
      <div className='flex flex-col md:flex-row justify-between items-center md:items-start gap-4 md:gap-6'>
        <div className='flex items-center md:items-start gap-3 md:gap-4'>
          <img src={logo} className='w-12 h-12 md:w-16 md:h-16' alt="Logo" />
          <p className='font-bold text-lg mt-4 md:text-2xl'>Recipe</p>
        </div>
        <p className='font-bold text-lg md:text-2xl text-[#1D4ED8] mt-2 md:mt-0'>Route</p>
      </div>
      <div className='bg-gray-200 ms-5 h-[2px] w-full mt-4'></div>

      <p className='text-center text-gray-400 mt-4 text-sm md:text-base'>
        © 2025 Nagy Osama™. All Rights Reserved.
      </p>
    </footer>
  )
}
