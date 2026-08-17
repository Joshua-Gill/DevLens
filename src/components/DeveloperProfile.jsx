import React from 'react'
import { FaGithub, FaLinkedin, FaReact,FaArrowLeft,  } from "react-icons/fa";
import { NavLink,Link } from 'react-router-dom';
import { House,LayersPlus,SquareChartGantt,SquareActivity ,Brain,GitCompareArrows,MapPin,BookOpen,Users,Star, Sparkles, ArrowRight,FileCode,CalendarDays,Flame,ArrowDownToLine,ExternalLink,Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom'
const DeveloperProfile = (props) => {
    const navigate = useNavigate();
  return (
    <>
   <div className='bg-[#05050B] grid grid-cols-[auto_1fr] pt-8 pb-8 pl-4'>

  {/* mainScreen */}
  <div className='pl-8 p-4 flex flex-col'>

    <div className='flex gap-5 absolute top-5 right-5'>
      <button
        onClick={() => navigate('/')}
        className='text-[#A1A1AA] gap-1 flex items-center transition-all duration-300 hover:text-white hover:-translate-x-1'
      >
        <FaArrowLeft />
        Back to Search
      </button>

      <button className='text-[#A1A1AA] transition-all duration-300 hover:text-white hover:rotate-12'>
        <Sun />
      </button>
    </div>

    {/* Profile div */}
    <div className='bg-[#0B0B14] p-6 flex items-center gap-6 border border-[#7C3AED]/70 relative rounded-xl mt-6 transition-all duration-300 hover:border-[#A855F7] hover:shadow-[0_0_30px_rgba(124,58,237,0.12)]'>

      {/* Profile image */}
      <div className='relative shrink-0'>
        <div className='absolute -inset-1 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] opacity-70 blur-sm' />

        <img
          className='relative text-white w-40 h-40 object-cover border-2 border-[#A855F7] rounded-full bg-[#05050B] transition-all duration-500 hover:scale-[1.03]'
          src={props.data.avatar_url}
          alt='User Avatar'
        />

        <span className='absolute bottom-2 right-2 w-5 h-5 rounded-full bg-[#22C55E] border-4 border-[#0B0B14]' />
      </div>

      <div className='flex flex-col gap-2 w-fit p-2'>
        <h1 className='text-white text-[40px] font-semibold tracking-tight'>
          {props.data.name}
        </h1>

        <p className='text-[#A78BFA]'>
          {`@${props.data.login}`}
        </p>

        <p className='text-[#A1A1AA] max-w-xl leading-6'>
          {props.data.bio}
        </p>

        <p className='text-[#71717A] flex items-center gap-2'>
          📍 {props.data.location}
        </p>

        <a
          className='text-[#A78BFA] transition-colors duration-300 hover:text-[#C4B5FD]'
          href={props.data.blog}
        >
          {props.data.blog}
        </a>

        <p className='text-[#71717A] gap-2 flex items-center'>
          <CalendarDays size={17} className='text-[#A855F7]' />
          {props.data.created_at}
        </p>
      </div>

      {/* Stats */}
      <div className='flex justify-evenly gap-14 mt-20 ml-auto mr-4'>

        <div className='text-center'>
          <h2 className='text-white flex justify-center gap-2'>
            <BookOpen className='text-[#A78BFA]' />
            {props.data.public_repos}
          </h2>
          <p className='text-[#A1A1AA] text-sm mt-1'>Repositories</p>
        </div>

        <div className='text-center'>
          <h2 className='text-white flex justify-center gap-2'>
            <Users className='text-[#A78BFA]' />
            {props.data.followers}
          </h2>
          <p className='text-[#A1A1AA] text-sm mt-1'>Followers</p>
        </div>

        <div className='text-center'>
          <h2 className='text-white flex justify-center gap-2'>
            <Users className='text-[#A78BFA]' />
            {props.data.following}
          </h2>
          <p className='text-[#A1A1AA] text-sm mt-1'>Following</p>
        </div>

        <div className='text-center'>
          <h2 className='text-white flex justify-center gap-2'>
            <Star className='text-[#A78BFA]' />
            {props.Stars}
          </h2>
          <p className='text-[#A1A1AA] text-sm mt-1'>Total Stars</p>
        </div>

      </div>

      <a
        href={props.data.html_url}
        className='text-white border border-[#9063ba] absolute top-5 right-8 flex items-center p-2 rounded-xl gap-2 transition-all duration-300 hover:bg-[#181329] hover:border-[#A855F7] hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]'
      >
        <FaGithub />
        View on GitHub
        <ExternalLink className='text-[#A78BFA]' />
      </a>

    </div>


    {/* AI Analysis */}
    <div className='flex justify-between items-end mt-6'>

      <div className='flex flex-col gap-2 text-white'>
        <h1 className='flex items-center'>
          DevLens Analysis Preview
          <Sparkles className='ml-2 text-[#A855F7]' size={20} />
        </h1>

        <p className='text-[#71717A]'>
          AI-powered insight to understand developers beyond the numbers.
        </p>
      </div>

      <a
        href='#analysis'
        className='flex items-center gap-1 text-white px-4 py-2 bg-[#31294b] rounded-lg transition-all duration-300 hover:bg-[#432f6d] hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(124,58,237,0.2)] active:scale-[0.97]'
      >
        <Sparkles className='text-[#A855F7]' size={20} />
        View Full Analysis
        <ArrowRight />
      </a>

    </div>


    {/* Developer Snapshot */}
    <div className='grid grid-cols-4 gap-4 mt-5'>

      {/* Snapshot */}
      <div className='col-span-2 bg-[#0B0B14] p-5 text-white border border-white/10 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/40 hover:shadow-[0_10px_35px_rgba(0,0,0,0.25)]'>

        <h2 className='text-white font-medium'>
          Developer Snapshot
        </h2>

        <p className='text-[#71717A] mt-1'>
          A quick overview of GitHub presence
        </p>

        <div className='flex w-full gap-5 mt-6'>

          {/* left div */}
          <div className='flex flex-col grow'>

            <div className='flex justify-between p-2 border-b border-white/10'>
              <h2 className='text-[#71717A] flex gap-2'>
                <BookOpen className='text-[#A855F7]' />
                Public Repos
              </h2>
              <p className='text-white'>{props.data.public_repos}</p>
            </div>

            <div className='flex justify-between p-2 border-b border-white/10 mt-6'>
              <h2 className='text-[#71717A] flex gap-2'>
                <FileCode className='text-[#A855F7]' />
                Public Gists
              </h2>
              <p className='text-white'>{props.data.public_gists}</p>
            </div>

            <div className='flex justify-between p-2 border-b border-white/10 mt-6'>
              <h2 className='text-[#71717A] flex gap-2'>
                <Users className='text-[#A855F7]' />
                Followers
              </h2>
              <p className='text-white'>{props.data.followers}</p>
            </div>

          </div>

          {/* right div */}
          <div className='flex flex-col grow'>

            <div className='flex justify-between p-2 border-b border-white/10'>
              <h2 className='text-[#71717A] flex gap-2'>
                <Star className='text-[#A855F7]' />
                Total Stars
              </h2>
              <p className='text-white'>{props.Stars}</p>
            </div>

            <div className='flex justify-between p-2 border-b border-white/10 mt-6'>
              <h2 className='text-[#71717A] flex gap-2'>
                <CalendarDays className='text-[#A855F7]' />
                Contributions (Last year)
              </h2>
              <p className='text-white'>22.6k</p>
            </div>

            <div className='flex justify-between p-2 border-b border-white/10 mt-6'>
              <h2 className='text-[#71717A] flex gap-2'>
                <Flame className='text-[#A855F7]' />
                Longest Streak
              </h2>
              <p className='text-white'>42 days</p>
            </div>

          </div>

        </div>
      </div>


      {/* Recent Activity */}
      <div className='text-white border border-white/10 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/40 hover:shadow-[0_10px_35px_rgba(0,0,0,0.25)]'>

        <div className='flex justify-between'>
          <h2 className='text-white font-medium'>
            Recent Activity
          </h2>

          <button className='text-[#A855F7] flex items-center transition-all duration-300 hover:text-[#C4B5FD]'>
            View All
            <ArrowRight size={17} />
          </button>
        </div>

        <div className='flex flex-col mt-6 gap-6'>

          <div className='flex gap-3 items-center'>
            <img
              src={props.data.avatar_url}
              className='w-9 h-9 rounded-full object-cover border border-[#7C3AED]'
              alt=''
            />

            <div className='flex flex-col gap-1'>
              <h2 className='text-white text-sm'>
                Pushed 3 commits to linux
              </h2>
              <p className='text-[#71717A] text-xs'>
                2 days ago
              </p>
            </div>
          </div>

          <div className='flex gap-3 items-center'>
            <img
              src={props.data.avatar_url}
              className='w-9 h-9 rounded-full object-cover border border-[#7C3AED]'
              alt=''
            />

            <div className='flex flex-col gap-1'>
              <h2 className='text-white text-sm'>
                Opened an issue in git
              </h2>
              <p className='text-[#71717A] text-xs'>
                5 days ago
              </p>
            </div>
          </div>

          <div className='flex gap-3 items-center'>
            <img
              src={props.data.avatar_url}
              className='w-9 h-9 rounded-full object-cover border border-[#7C3AED]'
              alt=''
            />

            <div className='flex flex-col gap-1'>
              <h2 className='text-white text-sm'>
                Closed a pull request
              </h2>
              <p className='text-[#71717A] text-xs'>
                1 week ago
              </p>
            </div>
          </div>

        </div>
      </div>


      {/* Quick Actions */}
      <div className='text-white border border-white/10 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/40 hover:shadow-[0_10px_35px_rgba(0,0,0,0.25)]'>

        <h1 className='text-white font-medium'>
          Quick Actions
        </h1>

        <button className='text-[#D4D4D8] flex gap-2 items-center bg-[#181D2C] p-2.5 w-full rounded-lg mt-5 transition-all duration-300 hover:bg-[#24203A] hover:text-white hover:translate-x-1'>
          <Users size={18} />
          Compare Developer
        </button>

        <button className='text-[#D4D4D8] flex gap-2 items-center bg-[#181D2C] p-2.5 w-full rounded-lg mt-3 transition-all duration-300 hover:bg-[#24203A] hover:text-white hover:translate-x-1'>
          <ArrowDownToLine size={18} />
          Download Report
        </button>

        <button className='text-[#D4D4D8] flex gap-2 items-center bg-[#181D2C] p-2.5 w-full rounded-lg mt-3 transition-all duration-300 hover:bg-[#24203A] hover:text-white hover:translate-x-1'>
          <ExternalLink size={18} />
          Share Profile
        </button>

      </div>

    </div>

  </div>

</div>

    </>
  )
}

export default DeveloperProfile