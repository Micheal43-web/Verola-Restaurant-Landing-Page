import React from 'react'

function ReviewCard({title,desc}) {
  return (
    <>
      <div className='flex grow rounded-3xl hover:-translate-y-1 hover:shadow-sm hover:shadow-[#FADCA3] transition-all flex-col p-6 border text-[#FADCA3] border-[#FADCA3]'>
        <span className='font-bold'>{title}</span>
        <span className='max-w-100'>{desc}</span>
      </div>
    </>
  )
}

export default ReviewCard