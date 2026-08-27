import React from 'react'
import { useState } from 'react';
import { NavLink } from 'react-router-dom'
import { Search, X,Menu } from 'lucide-react'
import { FaGithub, FaLinkedin, FaReact } from "react-icons/fa";

const Navbar = (props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <>
    <div className='p-2 bg-[#080810] flex items-center justify-between  px-4 lg:px-8 lg:py-4 sticky top-0 z-100   '>
      <NavLink onClick={props.scroll}  className='flex  justify-center font-bold text-white sm:text-[24px lg:text-[28px] px-4 ' >
         <Search strokeWidth={4} className='text-[#A78BFA] m-0 p-0 lg:mt-2 ' /> Dev <span className='text-[#A78BFA] font-extrabold  text-[18px] lg:text-[28px] '>Lens</span>
      </NavLink>
      <div className=' hidden md:flex items-center gap-16  lg:mr-24 '>
        <div className='flex  flex-col gap-2 group'>
        <a href='#how it works' className='text-[#A1A1AA] group-hover:text-violet-500 transition-colors duration-300 '>How it works</a>
        <div className='border group-hover:border-b-violet-500 w-full  transition-colors duration-300'></div>
        </div>
        <div className='flex  flex-col gap-2 group'>
        <a href='#features' className='text-[#A1A1AA] group-hover:text-violet-500  transition-colors duration-300'>Features</a>
        <div className='border group-hover:border-b-violet-500 w-full transition-colors duration-300'></div>
        </div>
        
        <div className='flex  flex-col gap-2 group'>
        <a href='#about' className='text-[#A1A1AA] group-hover:text-violet-500  transition-colors duration-300'>About</a>
        <div className='border group-hover:border-b-violet-500 w-full  transition-colors duration-300'></div>
        </div>
      
        <button className='text-white border border-white/10 px-4 py-2 rounded-lg flex gap-1'><FaGithub size={20} />Star on GitHub</button>
      </div>
          <div className="md:hidden text-white">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {/* 4. Mobile Dropdown Menu (Appears when toggled) */}

        {isMenuOpen && (
            <div className='absolute top-2 left-0 w-full bg-[#080810] border-t border-white/10 p-6 flex flex-col gap-6 md:hidden z-50 shadow-x'>
               
                  <a href='#how it works' onClick={() => setIsMenuOpen(false)}className='text-[#A1A1AA] hover:text-violet-500 transition-colors'>How it works</a>
                 <a  href='#features' onClick={() => setIsMenuOpen(false)}className='text-[#A1A1AA] hover:text-violet-500 transition-colors'>Features</a>
                 <a href='#about' onClick={() => setIsMenuOpen(false)}className='text-[#A1A1AA] hover:text-violet-500 transition-colors'>About</a>
                <button className='text-white border border-white/10 px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/5 transition-colors w-full'>
                   <FaGithub size={20} />
                     <span>Star on GitHub</span>
               </button>
            </div>
        )}
    </div>
    </>
  )
}

export default Navbar
