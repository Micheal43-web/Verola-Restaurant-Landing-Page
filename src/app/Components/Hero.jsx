"use client"

import { motion } from 'framer-motion'
import React from 'react'

function Hero() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}   // الحالة قبل الظهور
        animate={{ opacity: 1, y: 0 }}    // الحالة النهائية
        transition={{ duration: 0.8, ease: "easeOut" }}
        className='min-h-dvh flex flex-col items-center justify-center gap-10 pb-40 md:pb-75 px-3 md:px-8'
      >
        <h1 className='text-4xl md:text-7xl lg:text-8xl font-bold text-center text-[#FADCA3]'>
          Experience Fine Dining Like Never Before
        </h1>
        <p className='text-sm md:text-lg text-[#FADCA3] text-center font-light'>Discover handcrafted dishes, premium ingredients, and an unforgettable dining atmosphere.</p>
        <div className='flex  md:gap-5'>
          <button className='bg-[#FADCA3] text-[#711928] scale-85 md:scale-100 px-7  py-3 rounded-4xl cursor-pointer hover:-translate-y-1 transition-all'>
            Reserve a Table
          </button>
          <button className='text-[#FADCA3] border border-[#FADCA3] scale-85 md:scale-100 bg-none px-7 py-3 rounded-4xl cursor-pointer hover:-translate-y-1 transition-all'>
            View Menu
          </button>
        </div>
      </motion.div>
    </>
  )
}

export default Hero