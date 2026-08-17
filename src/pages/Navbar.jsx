import React from 'react'
import { NavLink } from 'react-router-dom'
import { Search } from 'lucide-react'
import { FaGithub, FaLinkedin, FaReact } from "react-icons/fa";

const Navbar = (props) => {
  return (
    <>
    <div className='p-2 bg-[#080810] flex items-center justify-between px-8 py-4 sticky top-0 z-100 '>
      <NavLink onClick={props.scroll}  className='flex align-middle font-bold text-white text-[28px]' >
         <Search size={25} h={25} strokeWidth={4.75} className='text-[#A78BFA] mr-2 mt-2' /> Dev <span className='text-[#A78BFA] font-extrabold text-[27px] '>Lens</span>
      </NavLink>
      <div className='flex items-center gap-16  mr-24'>
        <div className='flex  flex-col gap-2 group'>
        <a href='#how it works' className='text-[#A1A1AA] group-hover:text-violet-500 transition-colors duration-300'>How it works</a>
        <div className='border group-hover:border-b-violet-500 w-full  transition-colors duration-300'></div>
        </div>
        <div className='flex  flex-col gap-2 group'>
        <a href='#features' className='text-[#A1A1AA] group-hover:text-violet-500  transition-colors duration-300'>Features</a>
        <div className='border group-hover:border-b-violet-500 w-full   transition-colors duration-300'></div>
        </div>
        
        <div className='flex  flex-col gap-2 group'>
        <a href='#about' className='text-[#A1A1AA] group-hover:text-violet-500  transition-colors duration-300'>About</a>
        <div className='border group-hover:border-b-violet-500 w-full  transition-colors duration-300'></div>
        </div>
      
        <button className='text-white border border-white/10 px-4 py-2 rounded-lg flex gap-1'><FaGithub size={20} />          Star on GitHub</button>
      </div>
         
    </div>
    </>
  )
}

export default Navbar
{/* <Search size={16} strokeWidth={2.75} /> */}