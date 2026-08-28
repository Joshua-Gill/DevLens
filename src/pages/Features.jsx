import React from 'react'
import { ShieldCheck,Dot, CodeXml,Folder,ChartNoAxesColumnIncreasing,Zap,Clock3,Users,Link,Share2  } from 'lucide-react'

const Features = () => {
  return (
    <>
    <section id='features' className='flex flex-col justify-center items-center bg-[#080810]  min-h-[calc(100vh-72)] overflow-hidden'>
   <h1 className='text-[#A78BFA] flex mt-30'> <Dot strokeWidth={8} className='m-0 p-0 '/>FEATURES</h1>
   <div className='text-center mt-4  '>
      <h1 className='text-white text-3xl sm:text-5xl font-semibold  '>Powerful features to <br /> understand <span className='text-[#7C3AED] mt-0'>developers</span> better.</h1>
      <p className='text-[#A1A1AA] mt-2 font-light m-6'>DevLens  goes beyond stats to provode deep,actionable insights <br /> backend by real evidence from public repositories.</p>
    </div>
    {/* main feature div */}
  <div className='grid gird-col-1 sm:grid-cols-2 lg:grid-cols-3 mt-20 gap-5 mb-30 '>

       <div className='flex  bg-[#0B0B14] border border-[#242038]  rounded-xl gap-3  px-5 py-8 transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50  hover:shadow-xl hover:shadow-violet-500/10'>
           <div className='text-[#7C3AED] border border-[#242038] h-fit w-fit p-4 rounded-xl '> < CodeXml/></div>
          <div className=' flex flex-col justify-evenly'>
       <h2 className='text-[#F8FAFC]'>Skill Detection</h2>
       <p className='text-[#A1A1AA] mt-2 '>Automatically detect technologies,<br />frameeworks,and tools used across <br />repositories</p>
        <p className='text-[#7C3AED] flex gap-1 mt-5'> <ShieldCheck/> Evidence based</p>
        </div>
        </div>

          <div className='flex  bg-[#0B0B14] border border-[#242038] w-auto rounded-xl gap-3  p-4 transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50  hover:shadow-xl hover:shadow-violet-500/10'>
           <div className='text-[#7C3AED] border border-[#242038] h-fit w-fit p-4 rounded-xl '> < Folder/></div>
         <div className=' flex flex-col justify-between'>
       <h2 className='text-[#F8FAFC]'>Project Analysis</h2>
       <p className='text-[#A1A1AA]'>Analyze projects for activity,<br />maintenance,documentation, <br />and real-world impact</p>
        <p className='text-[#7C3AED] flex gap-1 '> <ChartNoAxesColumnIncreasing/> Impact driven</p>
        </div>
        </div>

         <div className='flex  bg-[#0B0B14] border border-[#242038]  rounded-xl gap-3  p-5 transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50  hover:shadow-xl hover:shadow-violet-500/10'>
           <div className='text-[#7C3AED] border border-[#242038] h-fit w-fit p-4 rounded-xl '> < Zap /></div>
         
       <div className=' flex flex-col justify-between'>
       <h2 className='text-[#F8FAFC]'>Activity Insights</h2>
       <p className='text-[#A1A1AA]'>Understand contribution patterns,<br />consistency, and development <br />momentum over time.</p>
        <p className='text-[#7C3AED] flex gap-1 '> <Clock3/> Time aware</p>
        </div>
        </div>

         <div className='flex  bg-[#0B0B14] border border-[#242038]  rounded-xl gap-3  p-5 transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50  hover:shadow-xl hover:shadow-violet-500/10'>
           <div className='text-[#7C3AED] border border-[#242038] h-fit w-fit p-4 rounded-xl '> < Users /></div>
         
       <div className=' flex flex-col justify-between'>
       <h2 className='text-[#F8FAFC]'>Collabrations</h2>
       <p className='text-[#A1A1AA]'>See how developers collabrate,<br />with others and contribute to<br />open source.</p>
        <p className='text-[#7C3AED] flex gap-1 '> <Users/>Community focused</p>
        </div>
        </div>

         <div className='flex  bg-[#0B0B14] border border-[#242038]  rounded-xl gap-3  p-5 transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50  hover:shadow-xl hover:shadow-violet-500/10 '>
           <div className='text-[#7C3AED] border border-[#242038] h-fit w-fit p-4 rounded-xl '> < ShieldCheck /></div>
        <div className=' flex flex-col justify-between'>
       <h2 className='text-[#F8FAFC]'>Evidence Based</h2>
       <p className='text-[#A1A1AA]'>Every insight is backend by real,<br />data from public repositories<br />and code activity.</p>
        <p className='text-[#7C3AED] flex gap-1 '> <ShieldCheck/>100% public data</p>
        </div>
    </div>

       <div className='flex  bg-[#0B0B14] border border-[#242038]  rounded-xl gap-3  p-5 transition-all duration-300 ease-out hover:-translate-y-2  hover:border-violet-500/50  hover:shadow-xl hover:shadow-violet-500/10'>
           <div className='text-[#7C3AED] border border-[#242038] h-fit w-fit p-4 rounded-xl '> < Share2 /></div>
        <div className=' flex flex-col justify-between'>
       <h2 className='text-[#F8FAFC]'>Clean & Sharable</h2>
       <p className='text-[#A1A1AA]'>Beutiful,sharable profiles <br />you can you in resume or <br />share with recruiters.</p>
        <p className='text-[#7C3AED] flex gap-1 mt-5 '> <Link/>Share with one click</p>
        </div>
        </div>
  </div>  
    </section>
    </>
  )
}

export default Features