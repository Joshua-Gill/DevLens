import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import DeveloperProfile from './DeveloperProfile';
import { FaGithub } from "react-icons/fa";
import { 
  House, LayersPlus, SquareChartGantt, SquareActivity, Brain, GitCompareArrows, 
  Star, Users, Code, Code2, FolderGit2, Activity, GitCommit, GitPullRequest, 
  CircleDot, Clock, FileText, Lightbulb, Check, Sparkles, Lock 
} from 'lucide-react';
import "react-circular-progressbar/dist/styles.css";

const Analyze = () => {
  const location = useLocation();
  const [data, setData] = useState(location.state?.data || null);
  const { username } = useParams(); 
  const [stars, setStars] = useState(0);

  useEffect(() => {
    if (!data && username) {
      const fetchUser = async () => {
        try {
          const res = await fetch(`https://api.github.com/users/${username}`);
          if (!res.ok) return;
          const obj = await res.json();
          setData(obj);
        } catch (err) {
          console.error(err);
        }
      };
      fetchUser();
    }
    if (username) getStars(username);
  }, [username, data]);
    
  const getStars = async (username) => {
    try {
      const res = await fetch(`https://api.github.com/users/${username}/repos`);
      const repos = await res.json();
      let totalStars = 0;
      if (Array.isArray(repos)) {
        for (const repo of repos) {
          totalStars += repo.stargazers_count;
        }
      }
      setStars(totalStars);
      return totalStars;
    } catch (err) {
      console.error(err);
    }
  };

  // Smooth scroll handler for Sidebar navigation links
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className='flex h-screen bg-[#050814] overflow-hidden text-white scroll-smooth'>
      
      {/* =========================================================
          1. FIXED SIDEBAR (Stays pinned on desktop)
      ========================================================= */}
      <aside className='w-full lg:w-[210px] shrink-0 h-full bg-[#070912] border-r border-white/10 hidden lg:flex flex-col justify-between p-4 z-20'>

        <div className='flex flex-col h-full py-2'>

          {/* Logo */}
          <Link
            to='/'
            className='flex items-center font-bold text-white text-[25px] px-2 mb-6'
          >
            <FaGithub
              size={25}
              strokeWidth={4}
              className='text-[#A78BFA] mr-2 shrink-0'
            />
            Dev
            <span className='text-[#A78BFA] font-extrabold ml-1'>
              Lens
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className='flex flex-col gap-2'>
            <a
              href='#Overview'
              onClick={(e) => scrollToSection(e, 'Overview')}
              className='flex items-center gap-3 rounded-lg px-3 py-2.5 bg-[#30205B] text-white text-sm transition-all duration-300 hover:bg-[#3B276D]'
            >
              <House size={18} className='text-[#A78BFA]' />
              Overview
            </a>

            <a
              href='#TechStack'
              onClick={(e) => scrollToSection(e, 'TechStack')}
              className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] text-sm transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white'
            >
              <LayersPlus size={18} />
              Tech Stack
            </a>

            <a
              href='#TopProjects'
              onClick={(e) => scrollToSection(e, 'TopProjects')}
              className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] text-sm transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white'
            >
              <SquareChartGantt size={18} />
              Top Projects
            </a>

            <a
              href='#Activity'
              onClick={(e) => scrollToSection(e, 'Activity')}
              className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] text-sm transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white'
            >
              <SquareActivity size={18} />
              Activity
            </a>

            <a
              href='#Insights'
              onClick={(e) => scrollToSection(e, 'Insights')}
              className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] text-sm transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white'
            >
              <Brain size={18} />
              Insights
            </a>

            <a
              href='#Compare'
              onClick={(e) => scrollToSection(e, 'Compare')}
              className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#A1A1AA] text-sm transition-all duration-300 hover:bg-[#0F0F1A] hover:text-white'
            >
              <GitCompareArrows size={18} />
              Compare
            </a>
          </nav>

          {/* User Profile Info Footer */}
          <div className='mt-auto pt-4 border-t border-white/5'>
            <div className='flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[#0F0F1A] transition-colors cursor-pointer'>
              <img
                className='rounded-full w-9 h-9 object-cover border border-[#393454] shrink-0'
                src={data?.avatar_url}
                alt='User Avatar'
              />

              <div className='flex flex-col min-w-0 grow'>
                <h3 className='text-white text-sm font-medium truncate'>
                  {data?.name || 'Developer'}
                </h3>
                <p className='text-[#71717A] text-xs truncate'>
                  @{data?.login || 'user'}
                </p>
              </div>

              <span className='ml-auto text-[#71717A] shrink-0'>
                ›
              </span>
            </div>
          </div>

        </div>
      </aside>

      {/* =========================================================
          2. SCROLLABLE CONTENT VIEWPORT (Profile + Analysis)
      ========================================================= */}
      <div className='flex-1 h-full overflow-y-auto scroll-smooth'>
        
        {/* DEVELOPER PROFILE SECTION */}
        <section id="Overview" className="scroll-mt-6">
          <DeveloperProfile data={data} Stars={stars}/>
        </section>

        {/* MAIN ANALYSIS CONTAINER */}
        <div id="analysis" className="min-h-screen bg-[#050814] p-8 flex flex-col scroll-mt-6">
          
          {/* PAGE HEADER */}
          <div className="flex flex-col gap-2">
            <h1 className="text-white font-semibold text-2xl">
              Analysis
            </h1>

            <p className="text-[#71717A]">
              GitHub activity insights based on public data
            </p>
          </div>

          {/* DEVELOPER SNAPSHOT */}
          <div id="TechStack" className="bg-[#0D1220] border border-[#1F2937] rounded-xl mt-6 p-6 scroll-mt-6">
            <div className="flex flex-col xl:flex-row justify-between gap-8">

              <div className="flex flex-col justify-center max-w-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs text-[#A78BFA] bg-[#181329] border border-[#312E81] px-3 py-1 rounded-full">
                    Based on public GitHub data
                  </span>
                </div>

                <h2 className="text-[#A855F7] font-semibold text-xl">
                  Active Open Source Developer
                </h2>

                <p className="text-[#A1A1AA] mt-3 leading-6">
                  Maintains public repositories across multiple technologies
                  with a visible GitHub presence.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
                <div className="flex flex-col items-center justify-center px-7 py-3 border-r border-[#1F2937]">
                  <Code className="text-[#8B5CF6]" size={22} />
                  <h3 className="text-white text-xl font-semibold mt-3">
                    {data?.public_repos ?? 0}
                  </h3>
                  <p className="text-[#A1A1AA] text-sm mt-1">Public Repositories</p>
                </div>

                <div className="flex flex-col items-center justify-center px-7 py-3 border-r border-[#1F2937]">
                  <Star className="text-amber-300" size={22} />
                  <h3 className="text-white text-xl font-semibold mt-3">
                    {stars ?? 0}
                  </h3>
                  <p className="text-[#A1A1AA] text-sm mt-1">Total Stars</p>
                </div>

                <div className="flex flex-col items-center justify-center px-7 py-3 border-r border-[#1F2937]">
                  <Users className="text-[#8B5CF6]" size={22} />
                  <h3 className="text-white text-xl font-semibold mt-3">
                    {data?.followers ?? 0}
                  </h3>
                  <p className="text-[#A1A1AA] text-sm mt-1">Followers</p>
                </div>

                <div className="flex flex-col items-center justify-center px-7 py-3">
                  <Code2 className="text-[#8B5CF6]" size={22} />
                  <h3 className="text-white text-xl font-semibold mt-3">—</h3>
                  <p className="text-[#A1A1AA] text-sm mt-1">Languages</p>
                  <span className="text-[10px] text-[#71717A] mt-1">Coming soon</span>
                </div>
              </div>

            </div>
          </div>

          {/* MAIN ANALYSIS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-6">

            {/* REPOSITORY OVERVIEW (TOP PROJECTS TARGET) */}
            <div id="TopProjects" className="lg:col-span-5 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5 scroll-mt-6">
              <div className="flex items-center gap-2">
                <FolderGit2 size={18} className="text-[#A855F7]" />
                <h2 className="font-semibold text-white">Repository Overview</h2>
              </div>

              <div className="grid grid-cols-2 mt-7 gap-4">
                <div className="rounded-lg bg-[#090D18] border border-[#1F2937] p-4">
                  <p className="text-xs text-[#71717A]">Public Repositories</p>
                  <p className="text-2xl font-semibold text-white mt-2">{data?.public_repos ?? 0}</p>
                </div>

                <div className="rounded-lg bg-[#090D18] border border-[#1F2937] p-4">
                  <p className="text-xs text-[#71717A]">Total Stars</p>
                  <p className="text-2xl font-semibold text-white mt-2">{stars ?? 0}</p>
                </div>

                <div className="rounded-lg bg-[#090D18] border border-[#1F2937] p-4">
                  <p className="text-xs text-[#71717A]">Total Forks</p>
                  <p className="text-2xl font-semibold text-white mt-2">—</p>
                  <p className="text-[10px] text-[#52525B] mt-1">Coming soon</p>
                </div>

                <div className="rounded-lg bg-[#090D18] border border-[#1F2937] p-4">
                  <p className="text-xs text-[#71717A]">Recently Updated</p>
                  <p className="text-2xl font-semibold text-white mt-2">—</p>
                  <p className="text-[10px] text-[#52525B] mt-1">Coming soon</p>
                </div>
              </div>

              <div className="mt-5 p-3 rounded-lg bg-[#181329]">
                <p className="text-xs text-[#A78BFA]">
                  Repository activity insights will expand as more GitHub data is analyzed.
                </p>
              </div>
            </div>

            {/* LANGUAGE DISTRIBUTION */}
            <div className="lg:col-span-3 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">
              <div className="flex items-center gap-2">
                <Code2 size={18} className="text-[#A855F7]" />
                <h2 className="font-semibold text-white">Language Distribution</h2>
              </div>

              <p className="text-xs text-[#71717A] mt-2">
                Languages used across public repositories
              </p>

              <div className="space-y-5 mt-7">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#E5E7EB]">JavaScript</span>
                    <span className="text-[#A1A1AA]">—</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#181D2C]">
                    <div className="h-full w-[65%] rounded-full bg-[#8B5CF6]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#E5E7EB]">TypeScript</span>
                    <span className="text-[#A1A1AA]">—</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#181D2C]">
                    <div className="h-full w-[45%] rounded-full bg-[#8B5CF6]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#E5E7EB]">Python</span>
                    <span className="text-[#A1A1AA]">—</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#181D2C]">
                    <div className="h-full w-[30%] rounded-full bg-[#8B5CF6]" />
                  </div>
                </div>
              </div>

              <div className="inline-block mt-5 rounded-lg bg-[#181329] px-3 py-2 text-xs text-[#71717A]">
                Language analysis <span className="text-[#A78BFA] ml-1">Coming soon</span>
              </div>
            </div>

            {/* RECENT PUBLIC ACTIVITY */}
            <div id="Activity" className="lg:col-span-4 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5 scroll-mt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity size={18} className="text-[#A855F7]" />
                  <h2 className="font-semibold text-white">Recent Public Activity</h2>
                </div>
                <span className="text-xs text-[#71717A]">Public events</span>
              </div>

              <div className="space-y-5 mt-7">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#181329] flex items-center justify-center">
                    <GitCommit size={15} className="text-[#A855F7]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#D4D4D8]">Public activity</p>
                    <p className="text-xs text-[#71717A] mt-1">Recent GitHub events will appear here</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#181329] flex items-center justify-center">
                    <GitPullRequest size={15} className="text-[#A855F7]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#D4D4D8]">Pull request activity</p>
                    <p className="text-xs text-[#71717A] mt-1">Coming soon</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#181329] flex items-center justify-center">
                    <CircleDot size={15} className="text-[#A855F7]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#D4D4D8]">Issue activity</p>
                    <p className="text-xs text-[#71717A] mt-1">Coming soon</p>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 rounded-lg border border-[#1F2937] bg-[#181D2C] py-2.5 text-sm text-[#A1A1AA] hover:bg-[#24164F] hover:text-white transition">
                View Activity
              </button>
            </div>

            {/* REPOSITORY INSIGHTS */}
            <div id="Insights" className="lg:col-span-5 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5 scroll-mt-6">
              <div className="flex items-center gap-2">
                <FolderGit2 size={18} className="text-[#A855F7]" />
                <h2 className="font-semibold text-white">Repository Insights</h2>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#1F2937] pb-4">
                  <div className="flex items-center gap-3">
                    <Star size={17} className="text-amber-300" />
                    <div>
                      <p className="text-sm text-[#D4D4D8]">Most starred</p>
                      <p className="text-xs text-[#71717A] mt-1">Repository with the most stars</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#A78BFA]">Coming soon</span>
                </div>

                <div className="flex items-center justify-between border-b border-[#1F2937] pb-4">
                  <div className="flex items-center gap-3">
                    <Clock size={17} className="text-[#A855F7]" />
                    <div>
                      <p className="text-sm text-[#D4D4D8]">Recently updated</p>
                      <p className="text-xs text-[#71717A] mt-1">Latest repository activity</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#A78BFA]">Coming soon</span>
                </div>
              </div>

              <button className="mt-6 rounded-lg bg-[#181D2C] border border-[#1F2937] px-4 py-2 text-sm text-[#D4D4D8] hover:bg-[#24164F] hover:text-white transition">
                View Repositories
              </button>
            </div>

            {/* DEVLENS TAKEAWAY */}
            <div className="lg:col-span-4 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5">
              <div className="flex items-center gap-2">
                <Lightbulb size={18} className="text-[#A855F7]" />
                <h2 className="font-semibold text-white">DevLens Takeaway</h2>
              </div>

              <div className="space-y-4 mt-6">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#8B5CF6] flex items-center justify-center shrink-0">
                    <Check size={12} className="text-white" />
                  </div>
                  <p className="text-sm text-[#D4D4D8]">Maintains public repositories</p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#8B5CF6] flex items-center justify-center shrink-0">
                    <Check size={12} className="text-white" />
                  </div>
                  <p className="text-sm text-[#D4D4D8]">Has projects across multiple technologies</p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-[#2D2450] bg-[#181329] p-3">
                <div className="flex items-start gap-2">
                  <Sparkles size={15} className="text-[#A855F7] mt-0.5 shrink-0" />
                  <p className="text-xs leading-5 text-[#A1A1AA]">
                    Contribution calendar and streak analytics are planned for a future version.
                  </p>
                </div>
              </div>
            </div>

            {/* ADVANCED ANALYTICS (COMPARE TARGET) */}
            <div id="Compare" className="lg:col-span-3 rounded-xl border border-[#1F2937] bg-[#0D1220] p-5 scroll-mt-6">
              <div className="flex items-center gap-2">
                <Lock size={17} className="text-[#A855F7]" />
                <h2 className="font-semibold text-white">Advanced Analytics</h2>
              </div>

              <p className="text-xs text-[#71717A] mt-2">
                More detailed analysis will be added in future versions.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span className="text-xs px-3 py-2 rounded-lg bg-[#181329] text-[#A78BFA]">Contributions</span>
                <span className="text-xs px-3 py-2 rounded-lg bg-[#181329] text-[#A78BFA]">Longest Streak</span>
                <span className="text-xs px-3 py-2 rounded-lg bg-[#181329] text-[#A78BFA]">Quality Score</span>
                <span className="text-xs px-3 py-2 rounded-lg bg-[#181329] text-[#A78BFA]">Developer Comparison</span>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                <span className="text-xs text-[#71717A]">Features coming soon</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Analyze;  
git add .
git commit -m "Adding Responsivness"
git push