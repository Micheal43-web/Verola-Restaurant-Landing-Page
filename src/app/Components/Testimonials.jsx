import React from 'react'
import ReviewCard from './ReviewCard'

function Testimonials() {
  return (
    <>
      <div className=' px-8 md:px-20 mt-15 mb-30 bg-[#711928]' id='testimonials'>
        <span className='text-2xl font-bold text-[#FADCA3]'>What Our Guests Say</span>

        <div className='flex flex-wrap gap-5 mt-15'>
          <ReviewCard title={"Review 1"} desc={"“A truly outstanding dining experience. The atmosphere and food were absolutely incredible.”"}/>
          <ReviewCard title={"Review 2"} desc={"“Beautiful presentation, amazing flavors, and excellent service from start to finish.”"}/>
        </div>
      </div>
    </>
  )
}

export default Testimonials