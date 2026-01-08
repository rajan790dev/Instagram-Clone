import React from 'react'

const Story = () => {
  const story = ['rajan1','rajan2','rajan3','rajan4','rajan5','rajan6'];
  return (
    <div className='flex pt-6 gap-4.25 select-none pointer-events-none'>
      {
        story.map((item)=>{
          return (
            <div className='flex flex-col items-center justify-center gap-1'>
        <div className='w-21.75 h-21.5 rounded-full 
            bg-linear-to-tr
            from-[#feda75]
            via-[#d62976]
            to-[#4f5bd5]
            flex items-center justify-center'>
              
          <img className='w-19.75 h-20 rounded-full bg-[#0c1014] p-0.75 ' src="https://res.cloudinary.com/dnuba4mov/image/upload/v1759062421/d8cp6sf832vrh19kko0s.jpg" alt="" />
          </div>
          <p className='text-[13px]'>{item}</p>
      </div>
          )
        })
      }
    </div>
  )
}

export default Story