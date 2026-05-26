

"use client"


import Link from "next/link";
import { useContext, useState } from "react";







function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)





  return (
    <nav className="z-1000 px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative">

      <span className="text-xl md:text-3xl text-[#FADCA3] font-bold">Verola Restaurant</span>

      <div className="hidden md:flex items-center rounded-full px-5 py-1 gap-3">
        <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
          Home
        </Link>
        <Link href="#featuredDishes" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
          Featured Dishes
        </Link>

        <Link href="#about" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
          About
        </Link>
        <Link href="#whyUs" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
          Why Us
        </Link>
        <Link href="#testimonials" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
          Testimonials
        </Link>



      </div>



      <div className="btnsMob flex items-center gap-4 md:hidden">

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
          <span className={`block w-6 h-0.5 bg-[#FADCA3] transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-[#FADCA3] transition-opacity ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-[#FADCA3] transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#711928] border-t border-[#FADCA3] flex flex-col p-5 gap-1 md:hidden z-50">
          <Link href="/" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
            Home
          </Link>
          <Link href="#featuredDishes" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
            Featured Dishes
          </Link>

          <Link href="#about" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
            About
          </Link>
          <Link href="#whyUs" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
            Why Us
          </Link>
          <Link href="#testimonials" className="px-4 py-1.5 rounded-full text-sm transition-colors font-medium text-[#FADCA3] hover:text-[#f7dfb4]">
            Testimonials
          </Link>

          <hr className="text-[#FADCA3]" />

        </div>



      )}
    </nav>
  );






}

export default NavBar;