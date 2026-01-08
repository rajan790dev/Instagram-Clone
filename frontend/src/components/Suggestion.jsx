import React from 'react'

const Suggestion = () => {
const suggest = [
  {
    username: "beingsalmankhan",
    name: "Salman Khan",
    dp: "https://res.cloudinary.com/dnuba4mov/image/upload/v1767359999/s1_qwmrhj.jpg",
  },
  {
    username: "irajdhaliwal",
    name: "Iraj Dhaliwal",
    dp: "https://res.cloudinary.com/dnuba4mov/image/upload/v1767359999/s2_elaeka.jpg",
  },
  {
    username: "dietmmonetization",
    name: "Diet Monetization",
    dp: "https://res.cloudinary.com/dnuba4mov/image/upload/v1767359999/s3_yldsfk.jpg",
  },
  {
    username: "priya_judoka_official",
    name: "Priya Judoka",
    dp: "https://res.cloudinary.com/dnuba4mov/image/upload/v1767359999/s4_seforw.jpg",
  },
  {
    username: "jyoti.nooran.1998",
    name: "Jyoti Nooran",
    dp: "https://res.cloudinary.com/dnuba4mov/image/upload/v1767359999/s5_dwl5i9.jpg",
  },
];


  return (
    <div className='hidden w-fit min-w-93 min-[1160px]:block pl-22.5 pt-9'>
      <div className='flex items-center'>
        <img className='w-11 h-11 rounded-full' src="https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg"  alt="" />
        <div className='text-[13px] ml-3 flex flex-col justify-center'>
          <p className=' font-semibold'>rajan_pj_</p>
          <p className='text-textGray'>rajan</p>
        </div>
        <p className='ml-auto text-[12px] font-semibold text-[#85a1ff] hover:underline cursor-pointer hover:text-[#9cb1fa]'>Switch</p>
      </div>
      <div className='mt-6 flex text-[13px]'>
        <p className=' font-bold text-textGray'>Suggested for you</p>
        <p className='hover:text-textGray ml-auto font-semibold text-[12px] cursor-pointer'>See All</p>
      </div>
      <div className='mt-3.5 w-full h-fit flex flex-col gap-4.25'>
        {suggest.map((item)=>{
          return(
             <div className='flex items-center'>
        <img className='w-11 h-11 rounded-full' src={item.dp}  alt="" />
        <div className='text-[13px] ml-3 flex flex-col justify-center'>
          <p className=' font-semibold'>{item.username}</p>
          <p className='text-textGray'>rajan</p>
        </div>
        <p className='ml-auto text-[12px] font-semibold text-[#85a1ff] hover:underline cursor-pointer hover:text-[#9cb1fa]'>Follow</p>
      </div>
          )
        })}
      </div>
    </div>
  )
}

export default Suggestion