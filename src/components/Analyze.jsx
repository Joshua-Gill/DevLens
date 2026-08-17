import React from 'react'
import { useState }from 'react'
import { useParams } from 'react-router-dom';
import { useEffect } from 'react'
import DeveloperProfile from './DeveloperProfile';
import { NavLink,Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaReact,FaArrowLeft,  } from "react-icons/fa";
import { House,LayersPlus,SquareChartGantt,SquareActivity ,Brain,GitCompareArrows,MapPin,BookOpen,Users,Star, Sparkles, ArrowRight,FileCode,CalendarDays,Flame,ArrowDownToLine,ExternalLink,Sun,Dot,Code,GitBranchPlus ,Activity, Code2,ThumbsUp,ShieldCheck,Check,Lightbulb,Download,Share2,GitCompare,FileDown, } from 'lucide-react';
import { CircularProgressbar,buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";


const Analyze = () => {
const percentage = 75;
    const { username } = useParams(); 
    const [data,setData]=useState('');
    const [stars,setStars]=useState('');
    useEffect(() => {
     handleAnalyze(username);
     getStars(username);
    }, [username])
    
    
    const handleAnalyze = async (username) => {
     const response = await fetch(`https://api.github.com/users/${username}`);
     const Objectdata = await response.json();
             setData(Objectdata);
             console.log(Objectdata);
            return Objectdata;
};
const getStars=async(username)=>{
     const res=await fetch(`https://api.github.com/users/${username}/repos`);
     const repos=await res.json();
     let totalStars=0;
     for(const repo of repos ){
          totalStars+=repo.stargazers_count;
     }
       setStars(totalStars);
     return totalStars;
}


    return (
   <>
   <div className='flex bg-[#050814]'>
    {/* sideBar */}
    <aside className='w-[210px] shrink-0 min-h-screen bg-[#070912] border-r border-white/10'>

  <div className='flex flex-col h-full px-4 py-6'>

    {/* Logo */}
    <Link
      to='/'
      className='flex items-center font-bold text-white text-[25px] px-2'
    >
      <FaGithub
        size={25}
        strokeWidth={4}
        className='text-[#A78BFA] mr-2'
      />

      Dev
      <span className='text-[#A78BFA] font-extrabold ml-1'>
        Lens
      </span>
    </Link>


    {/* Navigation */}
    <nav className='flex flex-col mt-8 gap-2'>

      <a
        href='#Overview'
        className='flex items-center gap-3 rounded-lg px-3 py-2.5 bg-[#30205B] text-white transition-all duration-300 hover:bg-[#3B276D] hover:translate-x-1'
      >
        <House size={18} className='text-[#A78BFA]' />
        Overview
      </a>

      <a
        href='#TechStack'
        className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white hover:translate-x-1'
      >
        <LayersPlus size={18} />
        Tech Stack
      </a>

      <a
        href='#TopProjects'
        className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white hover:translate-x-1'
      >
        <SquareChartGantt size={18} />
        Top Projects
      </a>

      <a
        href='#Activity'
        className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white hover:translate-x-1'
      >
        <SquareActivity size={18} />
        Activity
      </a>

      <a
        href='#Insights'
        className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white hover:translate-x-1'
      >
        <Brain size={18} />
        Insights
      </a>

      <a
        href='#Compare'
        className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white hover:translate-x-1'
      >
        <GitCompareArrows size={18} />
        Compare
      </a>

    </nav>


    {/* Pro Card */}
    <div className='mt-auto'>

      <div className='rounded-xl border border-[#31265A] bg-[#151126] p-4 transition-all duration-300 hover:border-[#7C3AED]/60 hover:shadow-[0_0_25px_rgba(124,58,237,0.12)]'>

        <div className='flex items-center gap-2'>
          <FaGithub className='text-[#A855F7]' size={17} />

          <h3 className='text-white font-medium'>
            DevLens Pro
          </h3>
        </div>

        <p className='text-[#A1A1AA] text-xs leading-5 mt-3'>
          Unlock advanced analytics and export insights.
        </p>

        <button className='w-full mt-4 rounded-lg bg-[#4C2A91] py-2 text-sm text-white transition-all duration-300 hover:bg-[#6336B5] hover:scale-[1.02] active:scale-[0.98]'>
          Upgrade Now
        </button>

      </div>


      {/* User */}
      <div className='flex items-center gap-3 mt-6 px-2 py-2'>

        <img
          className='rounded-full w-9 h-9 object-cover border border-[#393454]'
          src={data.avatar_url}
          alt='User Avatar'
        />

        <div className='flex flex-col min-w-0'>
          <h3 className='text-white text-sm truncate'>
            {data.name}
          </h3>

          <p className='text-[#71717A] text-xs truncate'>
            @{data.login}
          </p>
        </div>

        <span className='ml-auto text-[#71717A]'>
          ›
        </span>

      </div>

    </div>

  </div>

</aside>
     <main>
<DeveloperProfile data={data} Stars={stars}/>
    </main>
    </div>
{/* container */}

<div id="analysis" className='bg-[#050814] p-8 flex flex-col  '>
{/* main heading */}
<div className='flex flex-col gap-2'>
     <h1 className='text-white font-semibold text-2xl ' >Analysis</h1>
     <p className='text-[#71717A]'>Quick insights to evaluate developer potential</p>
</div>
{/* review container */}
 <div className='bg-[#0D1220] border border-[#1F2937] flex  w-full  pl-4 justify-evenly py-8 relative rounded-lg mt-6 '>
       <div className='flex gap-8 items-center'>
           {/* overall rating  div */}
          <div className='flex flex-col gap-2 text-center '>
            <p className='text-white'>Overall Rating</p>
          <div className="w-40 h-40">
             <CircularProgressbar value={20} text="20%" styles={buildStyles({ pathColor: "#7c3aed",textColor: "#ffffff",trailColor: "#27272a",pathTransitionDuration: 0.8,})}/>
          </div>
         </div>
               {/* developer review */}
               <div className=''>
                     <h1 className='text-[#7c3aed] m-2 font-semibold'>Good Developer</h1>
               <p className='text-[#71717A] m-2'>Consistent performer with <br /> good technical skills and <br />active contributions.</p>
                <button className='text-white flex items-center gap-2 m-2'><Dot className='text-[#7c3aed]  bg-[#7c3aed] rounded-full ' size={10}/> Above Average</button> 
               </div>
            </div>
            <div className='flex justify-evenly gap-2 mt-6'>
            <div className='flex flex-col gap-2 items-center px-10 border border-l-[#1F2937]  border-r-[#1F2937]  border-t-0 border-b-0'>
              <Code className='text-[#8B5CF6]'/>
             <h2 className='text-white flex gap-2'> {data.public_repos} </h2>
             <p className='text-[#A1A1AA]'>Repositories</p>
             <p className='text-white'>Good variety</p>
            </div>
              <div className='flex flex-col gap-2 items-center px-10 border  border-r-[#1F2937]  border-t-0 border-b-0'>
              <Star className='text-amber-300'/>
             <h2 className='text-white flex gap-2'> {stars} </h2>
             <p className='text-[#A1A1AA]'>Total Stars</p>
             <p className='text-white'>Strong Impact</p>
            </div>
              <div className='flex flex-col gap-2 items-center px-10 border   border-r-[#1F2937]  border-t-0 border-b-0'>
              <GitBranchPlus  className='text-[#7c3aed]'/>
             <h2 className='text-white flex gap-2'> </h2>
             <p className='text-[#A1A1AA]'>Contributions</p>
             <p className='text-white'>Active</p>
            </div>
             <div className='flex flex-col gap-2 items-center px-10 border   border-r-[#1F2937]  border-t-0 border-b-0'>
              <Flame className='text-[#7c3aed]'/>
             <h2 className='text-white flex gap-2'> </h2>
             <p className='text-[#A1A1AA]'>Longest Streak</p>
             <p className='text-white'>Very consistent</p>
            </div>
             <div className='flex flex-col gap-2 items-center px-10 border   border-t-0 border-b-0'>
              <Users className='text-[#7c3aed]'/>
             <h2 className='text-white flex gap-2'> </h2>
             <p className='text-[#A1A1AA]'>Followers</p>
             <p className='text-white text-sm'>Strong presence</p>
            </div>
            </div>  

            
 </div>
    

    {/* Analysis boxes */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-6">

  {/* ================= ACTIVITY ================= */}
  <div className="lg:col-span-5 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">

    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Activity size={18} className="text-[#A855F7]" />
        <h2 className="font-semibold text-white">
          Activity Overview
        </h2>
      </div>

      <span className="text-xs text-[#71717A]">
        Last 12 Months
      </span>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-3 mt-7 divide-x divide-[#1F2937]">

      <div className="text-center">
        <Activity size={17} className="mx-auto text-[#A855F7]" />
        <p className="text-2xl font-semibold text-white mt-2">
          1,234
        </p>
        <p className="text-xs text-[#A1A1AA] mt-1">
          Total Contributions
        </p>
      </div>

      <div className="text-center">
        <CalendarDays size={17} className="mx-auto text-[#A855F7]" />
        <p className="text-2xl font-semibold text-white mt-2">
          86
        </p>
        <p className="text-xs text-[#A1A1AA] mt-1">
          Active Days
        </p>
      </div>

      <div className="text-center">
        <Flame size={17} className="mx-auto text-[#A855F7]" />
        <p className="text-2xl font-semibold text-white mt-2">
          42 days
        </p>
        <p className="text-xs text-[#A1A1AA] mt-1">
          Longest Streak
        </p>
      </div>

    </div>

    {/* Fake contribution graph */}
    <div className="mt-7">

      <div className="flex justify-between text-[10px] text-[#71717A] mb-2">
        <span>Nov</span>
        <span>Dec</span>
        <span>Jan</span>
        <span>Feb</span>
        <span>Mar</span>
        <span>Apr</span>
        <span>May</span>
        <span>Jun</span>
        <span>Jul</span>
        <span>Aug</span>
        <span>Sep</span>
        <span>Oct</span>
      </div>

      <div className="grid grid-cols-12 gap-1">
        {Array.from({ length: 72 }).map((_, index) => (
          <div
            key={index}
            className={`h-2.5 rounded-[2px] ${
              index % 7 === 0
                ? "bg-[#A855F7]"
                : index % 4 === 0
                ? "bg-[#7C3AED]"
                : index % 3 === 0
                ? "bg-[#4C1D95]"
                : "bg-[#181329]"
            }`}
          />
        ))}
      </div>

      <div className="flex justify-end items-center gap-2 mt-3 text-[10px] text-[#71717A]">
        Less
        <span className="w-3 h-3 rounded-sm bg-[#181329]" />
        <span className="w-3 h-3 rounded-sm bg-[#4C1D95]" />
        <span className="w-3 h-3 rounded-sm bg-[#7C3AED]" />
        <span className="w-3 h-3 rounded-sm bg-[#A855F7]" />
        More
      </div>

    </div>
  </div>


  {/* ================= TOP LANGUAGES ================= */}
  <div className="lg:col-span-3 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">

    <div className="flex items-center gap-2">
      <Code2 size={18} className="text-[#A855F7]" />
      <h2 className="font-semibold text-white">
        Top Languages
      </h2>
    </div>

    <div className="space-y-4 mt-7">

      {[
        ["JavaScript", "42.3%", "w-[42%]"],
        ["TypeScript", "23.7%", "w-[24%]"],
        ["Python", "15.1%", "w-[15%]"],
        ["Java", "8.6%", "w-[9%]"],
        ["Other", "10.3%", "w-[10%]"],
      ].map(([name, percentage, width]) => (

        <div key={name}>

          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#E5E7EB]">
              {name}
            </span>

            <span className="text-[#A1A1AA]">
              {percentage}
            </span>
          </div>

          <div className="h-1.5 rounded-full bg-[#181D2C]">
            <div
              className={`h-full rounded-full bg-[#8B5CF6] ${width}`}
            />
          </div>

        </div>

      ))}

    </div>

    <div className="inline-block mt-5 rounded-lg bg-[#181329] px-3 py-2 text-xs text-[#A78BFA]">
      Dominant: <span className="font-semibold">JavaScript</span>
    </div>

  </div>


  {/* ================= STRENGTHS ================= */}
  <div className="lg:col-span-4 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">

    <div className="flex items-center gap-2">
      <ThumbsUp size={18} className="text-[#A855F7]" />
      <h2 className="font-semibold text-white">
        Strengths
      </h2>
    </div>

    <div className="space-y-5 mt-7">

      {[
        "Consistent contributions over the last year",
        "Strong problem solving skills",
        "Good repository quality & documentation",
        "Active in open source",
        "Diverse tech stack knowledge",
      ].map((strength) => (

        <div
          key={strength}
          className="flex items-start gap-3"
        >
          <div className="mt-0.5 rounded-full bg-[#8B5CF6] p-1">
            <Check size={12} className="text-white" />
          </div>

          <p className="text-sm text-[#D4D4D8]">
            {strength}
          </p>
        </div>

      ))}

    </div>
  </div>


  {/* ================= REPOSITORY QUALITY ================= */}
  <div className="lg:col-span-5 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">

    <div className="flex items-center gap-2">
      <ShieldCheck size={18} className="text-[#A855F7]" />
      <h2 className="font-semibold text-white">
        Repository Quality
      </h2>
    </div>

    <div className="flex items-center gap-7 mt-6">

      {/* Grade */}
      <div className="w-20 h-20 shrink-0">
        <CircularProgressbar
          value={85}
          text="A-"
          styles={buildStyles({
            pathColor: "#8B5CF6",
            trailColor: "#27272A",
            textColor: "#A855F7",
            textSize: "25px",
            pathTransitionDuration: 0.8,
          })}
        />
      </div>

      {/* Checks */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">

        {[
          "Well maintained repositories",
          "Active issue management",
          "Good documentation",
          "Clean commit history",
          "Proper use of README",
          "Multiple stars received",
        ].map((item) => (

          <div
            key={item}
            className="flex items-center gap-2"
          >
            <Check size={15} className="text-[#22C55E]" />
            <span className="text-xs text-[#A1A1AA]">
              {item}
            </span>
          </div>

        ))}

      </div>

    </div>
  </div>


  {/* ================= AI TAKEAWAY ================= */}
  <div className="lg:col-span-4 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">

    <div className="flex items-center gap-2">
      <Lightbulb size={18} className="text-[#A855F7]" />
      <h2 className="font-semibold text-white">
        DevLens Takeaway
      </h2>
    </div>

    <p className="text-sm leading-6 text-[#A1A1AA] mt-6">
      Active and consistent developer with strong open-source
      presence. Shows good technical skills and maintains
      quality repositories.
    </p>

    <p className="text-sm leading-6 text-[#A1A1AA] mt-3">
      Strong evidence of practical development experience
      across multiple technologies.
    </p>

  </div>


  {/* ================= QUICK ACTIONS ================= */}
  <div className="lg:col-span-3 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">

    <div className="flex items-center gap-2">
      <Lightbulb size={18} className="text-[#A855F7]" />
      <h2 className="font-semibold text-white">
        Quick Actions
      </h2>
    </div>

    <div className="flex flex-col gap-3 mt-6">

      <button className="flex items-center gap-3 rounded-lg bg-[#181D2C] px-3 py-2.5 text-sm text-[#D4D4D8] transition hover:bg-[#24164F]">
        <GitCompare size={16} />
        Compare Developer
      </button>

      <button className="flex items-center gap-3 rounded-lg bg-[#181D2C] px-3 py-2.5 text-sm text-[#D4D4D8] transition hover:bg-[#24164F]">
        <FileDown size={16} />
        Download Report
      </button>

      <button className="flex items-center gap-3 rounded-lg bg-[#181D2C] px-3 py-2.5 text-sm text-[#D4D4D8] transition hover:bg-[#24164F]">
        <Share2 size={16} />
        Share Profile
      </button>

    </div>

  </div>

</div>
</div>


   </>
  )
}

export default Analyze