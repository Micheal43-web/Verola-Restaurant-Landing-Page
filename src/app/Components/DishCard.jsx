"use client"

import { motion } from 'framer-motion'
import React from 'react'

function DishCard({ img, title, desc, cost, dur }) {

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: dur, ease: "easeOut" }
    }
  };



  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"        // مهم جداً
        viewport={{ once: true, amount: 0.3 }}  // once = يشتغل مرة واحدة
        transition={{ delay: 0.3 }}
        className='flex flex-col gap-3 max-w-70 md:max-w-90 cursor-pointer hover:-translate-y-1 hover:shadow-sm hover:shadow-[#711928] transition-all text-[#711928] border border-[#711928] rounded-3xl '
      >
        <img src={img} className='rounded-t-3xl ' />
        <div className='flex flex-col p-3'>
          <span className='px-2'>{title}</span>
          <span className='px-2'>{desc}</span>
          <span className='text-end'>{cost}</span>
        </div>
      </motion.div>
    </>
  )
}

export default DishCard