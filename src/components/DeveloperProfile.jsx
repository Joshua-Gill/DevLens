import React from 'react'
import { FaGithub, FaLinkedin, FaReact,FaArrowLeft,  } from "react-icons/fa";
import { NavLink,Link } from 'react-router-dom';
import { House,LayersPlus,SquareChartGantt,SquareActivity ,Brain,GitCompareArrows,MapPin,BookOpen,Users,Star, Sparkles, ArrowRight,FileCode,CalendarDays,Flame,ArrowDownToLine,ExternalLink,Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom'
const DeveloperProfile = (props) => {
    const navigate = useNavigate();
  if (!props.data) return null;
  return (
    <>
     <div className='bg-[#05050B] min-h-screen p-4 sm:p-6 lg:p-8 text-white'>

  {/* Main Screen Container */}
  <div className='max-w-7xl mx-auto flex flex-col gap-6'>

    {/* Top Header / Navigation */}
    <div className='flex justify-between items-center w-full'>
      <button
        onClick={() => navigate('/')}
        className='text-[#A1A1AA] gap-2 flex items-center text-sm sm:text-base transition-all duration-300 hover:text-white hover:-translate-x-1'
      >
        <FaArrowLeft />
        Back to Search
      </button>

      <button className='text-[#A1A1AA] p-2 transition-all duration-300 hover:text-white hover:rotate-12'>
        <Sun size={20} />
      </button>
    </div>

    {/* Profile Card */}
    <div className='bg-[#0B0B14] p-5 sm:p-8 flex flex-col xl:flex-row items-center xl:items-start justify-between gap-6 border border-[#7C3AED]/70 relative rounded-xl transition-all duration-300 hover:border-[#A855F7] hover:shadow-[0_0_30px_rgba(124,58,237,0.12)]'>

      {/* Profile Left Group: Avatar & Personal Info */}
      <div className='flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 w-full xl:w-auto'>
        {/* Profile image */}
        <div className='relative shrink-0'>
          <div className='absolute -inset-1 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] opacity-70 blur-sm' />
          <img
            className='relative text-white w-28 h-28 sm:w-36 sm:h-36 object-cover border-2 border-[#A855F7] rounded-full bg-[#05050B] transition-all duration-500 hover:scale-[1.03]'
            src={props.data.avatar_url}
            alt='User Avatar'
          />
          <span className='absolute bottom-2 right-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#22C55E] border-4 border-[#0B0B14]' />
        </div>

        {/* User Info */}
        <div className='flex flex-col gap-2 max-w-xl'>
          <h1 className='text-white text-2xl sm:text-4xl font-semibold tracking-tight'>
            {props.data.name}
          </h1>

          <p className='text-[#A78BFA] text-sm sm:text-base'>
            {`@${props.data.login}`}
          </p>

          {props.data.bio && (
            <p className='text-[#A1A1AA] leading-6 text-sm sm:text-base'>
              {props.data.bio}
            </p>
          )}

          <div className='flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm text-[#71717A] mt-1'>
            {props.data.location && (
              <span className='flex items-center gap-1.5'>
                📍 {props.data.location}
              </span>
            )}

            {props.data.blog && (
              <a
                className='text-[#A78BFA] transition-colors duration-300 hover:text-[#C4B5FD] truncate max-w-[200px] sm:max-w-xs'
                href={props.data.blog.startsWith('http') ? props.data.blog : `https://${props.data.blog}`}
                target='_blank'
                rel='noreferrer'
              >
                {props.data.blog}
              </a>
            )}

            <span className='flex items-center gap-1.5'>
              <CalendarDays size={16} className='text-[#A855F7]' />
              {props.data.created_at}
            </span>
          </div>
        </div>
      </div>

      {/* Right Column Group: GitHub Link & Primary Stats */}
      <div className='flex flex-col items-center xl:items-end justify-between w-full xl:w-auto gap-6 mt-4 xl:mt-0'>
        {/* GitHub Button */}
        <a
          href={props.data.html_url}
          target='_blank'
          rel='noreferrer'
          className='text-white text-sm border border-[#9063ba] flex items-center px-4 py-2 rounded-xl gap-2 transition-all duration-300 hover:bg-[#181329] hover:border-[#A855F7] hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]'
        >
          <FaGithub />
          View on GitHub
          <ExternalLink className='text-[#A78BFA]' size={16} />
        </a>

        {/* Top Header Stats Grid */}
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-6 w-full sm:w-auto text-center pt-4 border-t border-white/10 xl:border-t-0'>
          <div className='text-center'>
            <h2 className='text-white font-semibold text-lg sm:text-xl flex items-center justify-center gap-2'>
              <BookOpen className='text-[#A78BFA]' size={18} />
              {props.data.public_repos}
            </h2>
            <p className='text-[#A1A1AA] text-xs sm:text-sm mt-1'>Repositories</p>
          </div>

          <div className='text-center'>
            <h2 className='text-white font-semibold text-lg sm:text-xl flex items-center justify-center gap-2'>
              <Users className='text-[#A78BFA]' size={18} />
              {props.data.followers}
            </h2>
            <p className='text-[#A1A1AA] text-xs sm:text-sm mt-1'>Followers</p>
          </div>

          <div className='text-center'>
            <h2 className='text-white font-semibold text-lg sm:text-xl flex items-center justify-center gap-2'>
              <Users className='text-[#A78BFA]' size={18} />
              {props.data.following}
            </h2>
            <p className='text-[#A1A1AA] text-xs sm:text-sm mt-1'>Following</p>
          </div>

          <div className='text-center'>
            <h2 className='text-white font-semibold text-lg sm:text-xl flex items-center justify-center gap-2'>
              <Star className='text-[#A78BFA]' size={18} />
              {props.Stars}
            </h2>
            <p className='text-[#A1A1AA] text-xs sm:text-sm mt-1'>Total Stars</p>
          </div>
        </div>
      </div>

    </div>


    {/* AI Analysis Bar */}
    <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-2'>
      <div className='flex flex-col gap-1 text-white'>
        <h1 className='text-xl font-semibold flex items-center gap-2'>
          DevLens Analysis Preview
          <Sparkles className='text-[#A855F7]' size={20} />
        </h1>
        <p className='text-[#71717A] text-sm'>
          AI-powered insight to understand developers beyond the numbers.
        </p>
      </div>

      <a
        href='#analysis'
        className='w-full sm:w-auto justify-center flex items-center gap-2 text-white text-sm px-4 py-2.5 bg-[#31294b] rounded-lg transition-all duration-300 hover:bg-[#432f6d] hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(124,58,237,0.2)] active:scale-[0.97]'
      >
        <Sparkles className='text-[#A855F7]' size={18} />
        View Full Analysis
        <ArrowRight size={18} />
      </a>
    </div>


    {/* Developer Snapshot & Features Grid */}
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-1'>

      {/* Snapshot Card (Spans 2 columns on lg screens) */}
      <div className='lg:col-span-2 bg-[#0B0B14] p-5 sm:p-6 text-white border border-white/10 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/40 hover:shadow-[0_10px_35px_rgba(0,0,0,0.25)] flex flex-col justify-between'>
        <div>
          <h2 className='text-white font-medium text-lg'>
            Developer Snapshot
          </h2>
          <p className='text-[#71717A] text-xs sm:text-sm mt-0.5'>
            A quick overview of GitHub presence
          </p>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-6'>
            {/* Left Column */}
            <div className='flex flex-col gap-4'>
              <div className='flex justify-between items-center p-2 border-b border-white/10 text-sm'>
                <h2 className='text-[#71717A] flex items-center gap-2'>
                  <BookOpen className='text-[#A855F7]' size={16} />
                  Public Repos
                </h2>
                <p className='text-white font-medium'>{props.data.public_repos}</p>
              </div>

              <div className='flex justify-between items-center p-2 border-b border-white/10 text-sm'>
                <h2 className='text-[#71717A] flex items-center gap-2'>
                  <FileCode className='text-[#A855F7]' size={16} />
                  Public Gists
                </h2>
                <p className='text-white font-medium'>{props.data.public_gists}</p>
              </div>

              <div className='flex justify-between items-center p-2 border-b border-white/10 text-sm'>
                <h2 className='text-[#71717A] flex items-center gap-2'>
                  <Users className='text-[#A855F7]' size={16} />
                  Followers
                </h2>
                <p className='text-white font-medium'>{props.data.followers}</p>
              </div>
            </div>

            {/* Right Column */}
            <div className='flex flex-col gap-4'>
              <div className='flex justify-between items-center p-2 border-b border-white/10 text-sm'>
                <h2 className='text-[#71717A] flex items-center gap-2'>
                  <Star className='text-[#A855F7]' size={16} />
                  Total Stars
                </h2>
                <p className='text-white font-medium'>{props.Stars}</p>
              </div>

              <div className='flex justify-between items-center p-2 border-b border-white/10 text-sm'>
                <h2 className='text-[#71717A] flex items-center gap-2'>
                  <CalendarDays className='text-[#A855F7]' size={16} />
                  Contributions (Last year)
                </h2>
                <p className='text-white font-medium'>22.6k</p>
              </div>

              <div className='flex justify-between items-center p-2 border-b border-white/10 text-sm'>
                <h2 className='text-[#71717A] flex items-center gap-2'>
                  <Flame className='text-[#A855F7]' size={16} />
                  Longest Streak
                </h2>
                <p className='text-white font-medium'>42 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Recent Activity Card */}
      <div className='bg-[#0B0B14] text-white border border-white/10 rounded-xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/40 hover:shadow-[0_10px_35px_rgba(0,0,0,0.25)] flex flex-col justify-between'>
        <div>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-white font-medium text-lg'>
              Recent Activity
            </h2>
            <button className='text-[#A855F7] text-xs font-medium flex items-center gap-1 transition-all duration-300 hover:text-[#C4B5FD]'>
              View All
              <ArrowRight size={14} />
            </button>
          </div>

          <div className='flex flex-col gap-5'>
            <div className='flex gap-3 items-center'>
              <img
                src={props.data.avatar_url}
                className='w-9 h-9 rounded-full object-cover border border-[#7C3AED] shrink-0'
                alt=''
              />
              <div className='flex flex-col'>
                <h2 className='text-white text-sm font-medium leading-snug'>
                  Pushed 3 commits to linux
                </h2>
                <p className='text-[#71717A] text-xs mt-0.5'>
                  2 days ago
                </p>
              </div>
            </div>

            <div className='flex gap-3 items-center'>
              <img
                src={props.data.avatar_url}
                className='w-9 h-9 rounded-full object-cover border border-[#7C3AED] shrink-0'
                alt=''
              />
              <div className='flex flex-col'>
                <h2 className='text-white text-sm font-medium leading-snug'>
                  Opened an issue in git
                </h2>
                <p className='text-[#71717A] text-xs mt-0.5'>
                  5 days ago
                </p>
              </div>
            </div>

            <div className='flex gap-3 items-center'>
              <img
                src={props.data.avatar_url}
                className='w-9 h-9 rounded-full object-cover border border-[#7C3AED] shrink-0'
                alt=''
              />
              <div className='flex flex-col'>
                <h2 className='text-white text-sm font-medium leading-snug'>
                  Closed a pull request
                </h2>
                <p className='text-[#71717A] text-xs mt-0.5'>
                  1 week ago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Quick Actions Card */}
      <div className='bg-[#0B0B14] text-white border border-white/10 rounded-xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/40 hover:shadow-[0_10px_35px_rgba(0,0,0,0.25)] flex flex-col justify-between'>
        <div>
          <h1 className='text-white font-medium text-lg mb-4'>
            Quick Actions
          </h1>

          <div className='flex flex-col gap-3'>
            <button className='text-[#D4D4D8] text-sm flex gap-3 items-center justify-start bg-[#181D2C] p-3 w-full rounded-lg transition-all duration-300 hover:bg-[#24203A] hover:text-white hover:translate-x-1'>
              <Users size={18} className='text-[#A855F7]' />
              Compare Developer
            </button>

            <button className='text-[#D4D4D8] text-sm flex gap-3 items-center justify-start bg-[#181D2C] p-3 w-full rounded-lg transition-all duration-300 hover:bg-[#24203A] hover:text-white hover:translate-x-1'>
              <ArrowDownToLine size={18} className='text-[#A855F7]' />
              Download Report
            </button>

            <button className='text-[#D4D4D8] text-sm flex gap-3 items-center justify-start bg-[#181D2C] p-3 w-full rounded-lg transition-all duration-300 hover:bg-[#24203A] hover:text-white hover:translate-x-1'>
              <ExternalLink size={18} className='text-[#A855F7]' />
              Share Profile
            </button>
          </div>
        </div>
      </div>

    </div>

  </div>

</div>

    </>
  )
}

export default DeveloperProfile