import { ArrowRight } from 'lucide-react'
import React from 'react'

function About() {
  return (
    <>
      <div className='px-8 md:px-20 pt-15 pb-30' id="about">
        <span className='text-2xl font-bold text-[#FADCA3]'>About Us</span>

        <div className='mt-30 flex flex-col gap-6 items-center justify-center'>
          <span className='text-5xl text-[#FADCA3] text-center'>
            A Culinary Experience Crafted with Passion
          </span>
          <span className='text-[#FADCA3] text-center '>
            We combine elegant atmosphere, exceptional service, and delicious cuisine to create memorable moments for every guest.
          </span>

          <button className='flex justify-between gap-5 cursor-pointer hover:-translate-y-1 transition-all bg-[#FADCA3] text-[#711928] px-8 py-2 rounded-4xl'>
            <span>
              More
            </span>
            <ArrowRight />
          </button>

        </div>


      </div>
    </>
  )
}

export default About