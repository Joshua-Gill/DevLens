import React from 'react'
import { ShieldCheck,Dot,Lock , Vote,Search, Database,ChartNoAxesColumnIncreasing, Sparkle,MoveRight } from 'lucide-react';
const HowitWorks = () => {
  return (
    <>
    <section id='how it works' className='flex flex-col justify-center items-center bg-[#080810]  overflow-hidden '>
     <h1 className='text-[#A78BFA] flex mt-30'> <Dot strokeWidth={8} className='m-0 p-0 '/>HOW IT WORKS</h1>
     <div className='text-center mt-4 '>
      <h1 className='text-white text-3xl md:text-4xl font-semibold '>See how DevLens works <br /> in <span className='text-[#7C3AED] mt-0'>4 simple steps.</span></h1>
     <p className='text-[#A1A1AA] mt-2 font-light m-6'>DevLens analyzes public GitHub data and turns it into meaningful <br /> insights that help you understands any developer's skills,projects,and imapact</p>
     </div>
     {/* outer div */}
       <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 relative'>
        {/* inner divs */}
        <div className='flex flex-col items-center gap-3 px-4 py-12 bg-[#0B0B14] border border-[#242038]   border-b-[#7C3AED] rounded-xl relative  transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 '>
         <div className='absolute top-2 left-2 p-2 px-4 rounded-full border border-[#242038] text-[#c6cace]'>1</div>
         <div className='text-[#A855F7] border  border-[#242038]  rounded-full w-fit p-4 '> <Search strokeWidth={4} size={35} /></div> 
          <div className='text-center'>
            <h3 className='text-[#F8FAFC]'>Enter GitHub Username</h3>
            <p className='text-[#A1A1AA] mt-3 text-xs'> Search any public GitHub <br /> username. No login required</p>
          </div>
          </div>
 
          <div className='flex flex-col items-center gap-3 px-4 py-12 bg-[#0B0B14] border border-[#242038]   border-b-[#7C3AED] rounded-xl relative  transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50  hover:shadow-xl hover:shadow-violet-500/10'>
         <div className='absolute top-2 left-2 p-2 px-4 rounded-full border border-[#242038] text-[#c6cace]'>2</div>
         <div className='text-[#A855F7] border  border-[#242038]  rounded-full w-fit p-4 '> < Database strokeWidth={3} size={35} /></div> 
          <div className='text-center'>
            <h3 className='text-[#F8FAFC]'>We Fetch & Analyze</h3>
            <p className='text-[#A1A1AA] mt-3 text-xs'> We collect public data from  <br /> GitHub and analyze code, <br /> activity, and projects.</p>
          </div>
          </div>
          
          <div className='flex flex-col items-center gap-3 px-4 py-12 bg-[#0B0B14] border border-[#242038]   border-b-[#7C3AED] rounded-xl relative  transition-all duration-300 ease-out hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10'>
         <div className='absolute top-2 left-2 p-2 px-4 rounded-full border border-[#242038] text-[#c6cace]'>3</div>
         <div className='text-[#A855F7] border  border-[#242038]  rounded-full w-fit p-4 '> < ChartNoAxesColumnIncreasing strokeWidth={4} size={35} /></div> 
          <div className='text-center'>
            <h3 className='text-[#F8FAFC]'>Generate Insights</h3>
            <p className='text-[#A1A1AA] mt-3 text-xs'>Our engine identifies skills,  <br /> strengths,patterns,and <br /> key contributions.</p>
          </div>
          </div>
  
              <div className='flex flex-col items-center gap-3 px-4 py-12 bg-[#0B0B14] border border-[#242038]   border-b-[#7C3AED] rounded-xl relative  transition-all duration-300 ease-out hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10'>
         <div className='absolute top-2 left-2 p-2 px-4 rounded-full border border-[#242038] text-[#c6cace]'>4</div>
         <div className='text-[#A855F7] border  border-[#242038]  rounded-full w-fit p-4 '> < Sparkle strokeWidth={3} size={30} /></div> 
          <div className='text-center'>
            <h3 className='text-[#F8FAFC]'>Get Clear Understanding</h3>
            <p className='text-[#A1A1AA] mt-3 text-xs'>View a clean,evidence-based <br /> profile that shows what the <br /> developer truly demonstrates.</p>
          </div>
          </div>        
       </div>

        <div className='flex flex-wrap items-center justify-center gap-10 mt-20 mb-20'>
          <p className='text-[#A1A1AA] flex'><ShieldCheck className='text-[#A78BFA]'/> 100% Public Data</p>
          <p className='text-[#A1A1AA] flex'><Lock className='text-[#A78BFA]'/> No access to private repositories</p>
          <p className='text-[#A1A1AA] flex'>< Vote className='text-[#A78BFA]'/>Privacy focused</p>
        </div>
    </section>
    </>
  )
}

export default HowitWorks