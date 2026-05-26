
import React from 'react'

function WUCard({icon , title , desc}) {
  return (
    <>
      <div className='flex flex-col gap-2 p-7 hover:-translate-y-1 hover:shadow-sm hover:shadow-[#711928] transition-all border text-[#711928] border-[#711928] rounded-3xl'>
        <span>
          {icon}
        </span>
        <span className='font-bold'>
          {title}
        </span>
        <span>
          {desc}
        </span>
      </div>
    </>
  )
}

export default WUCard