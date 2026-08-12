import React from 'react'
import { NavLink } from 'react-router-dom'
import { Search } from 'lucide-react'
import { FaGithub, FaLinkedin, FaReact } from "react-icons/fa";

const Navbar = () => {
  return (
    <>
    <div className='p-2 bg-[#080810] flex items-center justify-between px-8 py-4 sticky top-0 z-100 '>
      <NavLink to='/' className='flex align-middle font-bold text-white text-[28px]' >
         <Search size={25} h={25} strokeWidth={4.75} className='text-[#A78BFA] mr-2 mt-2' /> Dev <span className='text-[#A78BFA] font-extrabold text-[27px] '>Lens</span>
      </NavLink>
      <div className='flex items-center gap-16 text-gray-300 mr-24'>
        <a href='#how it works' className=' hover:text-white' >How it works</a>
        <a href='#features' className=' hover:text-white'>Features</a>
        <a href='#about' className=' hover:text-white'>About</a>
        <button className=' hover:text-white border border-white/10 px-4 py-2 rounded-lg flex gap-1'><FaGithub size={20} />          Star on GitHub</button>
      </div>
         
    </div>
    </>
  )
}

export default Navbar
{/* <Search size={16} strokeWidth={2.75} /> */}