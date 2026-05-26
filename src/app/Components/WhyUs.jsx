import React from 'react'
import WUCard from './WUCard'
import { Sparkle, WavesVertical, Zap } from 'lucide-react'

function WhyUs() {
  return (
    <>
      <div className='px-8 md:px-20 pt-15 pb-30 bg-[#FADCA3]' id='whyUs'>
        <span className='text-[#711928] text-2xl font-bold'>Why Us</span>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-15'>
          <WUCard icon={<WavesVertical />} title={"Fresh Ingredients"} desc={"Only the freshest ingredients selected daily for exceptional taste."}/>
          <WUCard icon={<Sparkle />} title={"Luxury Atmosphere"} desc={"An elegant dining environment designed for comfort and unforgettable moments."}/>
          <WUCard icon={<Zap />} title={"Fast Service"} desc={"Professional staff delivering premium service with attention to every detail."}/>
        </div>
      </div>
    </>
  )
}

export default WhyUs