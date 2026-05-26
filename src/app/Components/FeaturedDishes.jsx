import React from 'react'
import DishCard from './DishCard'

function FeaturedDishes() {
  return (
    <>
      <div className='px-8 md:px-20 py-15 bg-[#FADCA3]' id='featuredDishes'>
        <span className='text-2xl font-bold text-[#711928] '>Featured Dishes</span>

        <div className='flex justify-center gap-5 xl:justify-between mt-15 flex-wrap '>
          <DishCard dur={1} title={"Burger"} desc="Juicy beef burger layered with melted cheese and signature sauce." cost="40$" img={"https://images.pexels.com/photos/28902883/pexels-photo-28902883.jpeg"}/>
          <DishCard dur={1.2} title={"Steak"} desc="Perfectly grilled steak served with premium seasoning and fresh vegetables." cost="35$" img={"https://images.pexels.com/photos/27305263/pexels-photo-27305263.jpeg"}/>
          <DishCard dur={1.5} title={"Pasta"} desc="Creamy pasta topped with fresh herbs and rich parmesan cheese." cost="20$" img={"https://images.pexels.com/photos/31094837/pexels-photo-31094837.jpeg"}/>
        </div>
      </div>
    </>
  )
}

export default FeaturedDishes