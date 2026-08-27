import React from 'react'
import { useState } from 'react';
import Navbar from '../pages/Navbar'
import { ShieldCheck, Search, ChartNoAxesColumnIncreasing, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaReact, FaHeart, FaArrowUp } from "react-icons/fa";
import '../index.css'
import HowitWorks from './HowitWorks';
import Features from './Features';
import About from './About';
import { useNavigate } from "react-router-dom";

const Home = () => {
const navigate = useNavigate();
const [status,setStatus]=useState('idle');  
const [data,setData]=useState(null);
  const [username, setUsername] = useState('');
   const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
const handleAnalyze = async () => {
  if (!username.trim()) return;
   if (!navigator.onLine) {
    alert("Please connect to the internet.");
    return;
  }

  setStatus("analyzing");
   
  try {
    const response = await fetch(
      `https://api.github.com/users/${username.trim()}`
    );

    if (!response.ok) {
      throw new Error("GitHub user not found");
    }

    const Objectdata = await response.json();

    setData(Objectdata);
    setStatus("ready");
  } catch (error) {
    console.error(error);
    setStatus("idle");
  }
};


  return (
  <>

  <Navbar scroll={scrollToTop}/>
  {/* Home */}
    <div className=" flex flex-col items-center justify-center  min-h-[calc(100vh-72px)] gap-8 bg-[#080810]
       bg-[radial-gradient(circle_at_0%_45%,rgba(124,58,237,0.18),transparent_35%),radial-gradient(circle_at_100%_45%,rgba(124,58,237,0.18),transparent_35%)] overflow-hidden p-2"> 
         <div className='text-center gap-2'>
            <h1 className='text-[#F5F5F7] text-4xl md:text-6xl font-medium heading-enter mt-10'>Understand any developer <br /> from their <span className='text-[#A78BFA]'>GitHub.</span></h1>
           <p className='text-[#A1A1AA] text-sm md:text-xl'>DevLens analyzes public GitHub data and turns it into meaningful <br /> insights about skills,projects,and impact.</p>
         </div>
    
        <div className="w-fit rounded-2xl p-1" style={{ background:"linear-gradient(120deg, rgba(100,116,139,0.25), rgba(124,58,237,0.75), rgba(100,116,139,0.2))",
  }}
>
   {/* This hides the gradient everywhere except the 1px edge */}
   <div className="rounded-2xl bg-[#080B14]  p-4 sm:p-6  ">
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 bg-[#11111B]/80 p-3 sm:p-2 search-enter ">
     <input onChange={(e)=>setUsername(e.target.value)} type="text" placeholder=" Enter your GitHub username" className="w-full sm:w-sm flex-1 rounded-lg sm:rounded-sm border border-white/10 bg-transparent p-3 sm:p-1 text-[#E5E7EB] outline-none  transition-all duration-300  placeholder:text-zinc-500  focus:border-violet-500 focus:ring-2  focus:ring-violet-500/20 text-base sm:text-sm"/>
    <button type="button" disabled={status=== 'Fetching Profile'} onClick={()=>{ console.log("status:", status); if(status==='idle'){handleAnalyze()} if (status === "ready"){navigate(`/analyze/${username}`, {state: { data },});}}} className=" w-full sm:w-auto justify-center rounded-xl  bg-[#7C3AED] px-6 py-3 sm:py-2 font-medium text-white flex transition-all duration-300 hover:scale-[1.03]  hover:bg-violet-500  hover:shadow-lg hover:shadow-violet-500/25 active:scale-[0.97]"><Sparkles size={15} className='mt-0.5 mr-0.5'/>{status === "idle" && "Analyze"}{status === "analyzing" && "Fetching Profile....."}{status === "ready" && "Analysis Ready →"}</button>
   
    </div>
  <div className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-[#71717A]">
      <span className="flex">
        <span className="mt-0.5 text-[#7C3AED]">
          <ShieldCheck size={15} />
        </span>
        No login required
      </span>

      <span>
        <span className="text-[#7C3AED]">•</span> 100% public data
      </span>

      <span>
        <span className="text-[#7C3AED]">•</span> Privacy focused
      </span>

    </div>
    </div> 
    
      
</div>
     <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8'>

      <div className='flex bg-[#0D0D17] border border-white/10  w-full p-8 rounded-2xl gap-2 feature-enter [animation-delay:0.45s]'>
        <div className='h-12 w-16 flex items-center justify-center rounded-2xl  text-[#A78BFA] border border-white/10  '>  <Search /> </div>
       <div >
        <h1 className='text-white'>Deep Analysis</h1>
        <p className='text-[#A1A1AA]'>We go beyond stats and analyze <br />projects,code,activity and more.</p>
        </div>
      </div>

       <div className='flex bg-[#0D0D17] border border-white/10  w-full p-8 rounded-2xl gap-2 feature-enter [animation-delay:0.6s]'>
        <div className=' h-12 w-16 flex items-center justify-center rounded-2xl  bg-[#355E3B] text-[#C0EC83] '>  <ShieldCheck/> </div>
       <div >
        <h1 className='text-white'>Evidence Based</h1>
        <p className='text-[#A1A1AA]'>Every insight is backend by real <br />evidence from public repositories.</p>
        </div>
      </div>

       <div className=' flex  bg-[#0D0D17] border border-white/10  w-full p-8 rounded-2xl gap-2 feature-enter [animation-delay:0.75s]'>
        <div className='h-12 w-16 flex items-center justify-center bg-[#081B2C] text-[#3c9be0] rounded-2xl '>  <ChartNoAxesColumnIncreasing/> </div>
       <div >
        <h1 className='text-white'>Clear Insights</h1>
        <p className='text-[#A1A1AA]'>Get a clear piture of skills, <br />strengths,and areas to grow.</p>
        </div>
      </div>
     </div>

        <p className='text-[#A1A1AA] mt-5'>Trusted by developers and recruiters worldwide</p>  
        <a href='#how it works' className='bg-[#0D0D17] p-2 text-[#A78BFA] border border-[#A78BFA] rounded-full px-3.5 scroll-hint   transition-all duration-300 hover:scale-110  hover:border-violet-500'>↓</a>
  </div> 
    <HowitWorks/> 
    <Features/>
    <About/>
  {/* Footer */}
    
   <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#05050b] px-6 pb-8 pt-16 text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Main footer content */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#"
              className="group inline-flex items-center gap-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-400 transition-all duration-300 group-hover:scale-105 group-hover:border-purple-400/50 group-hover:bg-purple-500/20 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]">
                <Search size={19} strokeWidth={2.2} />
              </div>

              <span className="text-xl font-bold tracking-tight">
                Dev<span className="text-purple-400">Lens</span>
              </span>
            </a>

            <p className="mt-5 text-sm leading-6 text-slate-400">
              A developer-focused lens that turns public GitHub activity
              into meaningful technical insight.
            </p>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors duration-300 hover:text-white"
            >
              <FaGithub size={17} />

              GitHub

            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              Explore
            </h3>

            <div className="flex flex-col gap-3 text-sm text-slate-400">
              <a
                href="#how-it-works"
                className="transition-all duration-300 hover:translate-x-1 hover:text-purple-400"
              >
                How It Works
              </a>

              <a
                href="#features"
                className="transition-all duration-300 hover:translate-x-1 hover:text-purple-400"
              >
                Features
              </a>

              <a
                href="#about"
                className="transition-all duration-300 hover:translate-x-1 hover:text-purple-400"
              >
                About
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="md:text-right">
            <h3 className="mb-3 text-sm font-semibold text-white">
              Ready to explore?
            </h3>

            <p className="mb-5 max-w-xs text-sm leading-6 text-slate-400 md:ml-auto">
              Enter a GitHub username and discover what their public work
              demonstrates.
            </p>

            <a
              href="#top"
              className="group inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-2.5 text-sm font-medium text-purple-300 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:bg-purple-500/20 hover:text-purple-200 hover:shadow-[0_10px_30px_rgba(124,58,237,0.15)]"
            >
              <Search
                size={16}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              Analyze a GitHub profile
            </a>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/[0.07] pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          
          <p>
            © {new Date().getFullYear()} DevLens. Built for developers.
          </p>

          <div className="flex items-center gap-1">
            Made with
            <FaHeart
              size={14}
              className="mx-1 text-purple-500 transition-transform duration-300 hover:scale-125"
            />
            for the developer community.
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-purple-500/10"
          >
            <FaArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
   </>
   

   );
}


export default Home