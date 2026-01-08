import React, { useState } from 'react'
import {assets} from '../assets/assets'

const Navbar = () => {

    const [showMobileMenu, setShowMobileMenu] = useState(false)

  return (
    <nav className='absolute top-0 left-0 w-full z-10'>
        <div className='container mx-auto flex items-center justify-between py-4 px-6 md:px-10 lg:px-16 bg-transparent'>
            <img src={assets.logo} alt="" />

            <ul className='hidden md:flex gap-7 text-white'>
                <a href="#header" className='cursor-pointer hover:text-gray-400'>Home</a>
                <a href="#about" className='cursor-pointer hover:text-gray-400'>About</a>
                <a href="#project" className='cursor-pointer hover:text-gray-400'>Projects</a>
                <a href="#testimonial" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
            </ul>

            <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign up</button>

            <img src={assets.menu_icon} onClick={()=>setShowMobileMenu(true)} className='md:hidden w-7 ' alt="" />
        </div>

        {/* -------mobile-menu------- */}
        <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'}  right-0 top-0 bottom-0 overflow-hidden bg-white  transition-all`}> 
            <div className='flex justify-end p-6 cursor-pointer'>
                <img src={assets.cross_icon} onClick={()=>setShowMobileMenu(false)} className='w-6'  alt="" />
            </div>
            <ul className='flex flex-col items-center gap-2 py-5 px-5 text-lg font-medium'>
                <a href="#header" onClick={()=>setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block'>Home</a>
                <a href="#about" onClick={()=>setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block'>About</a>
                <a href="#project" onClick={()=>setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block'>Projects</a>
                <a href="#testimonial" onClick={()=>setShowMobileMenu(false)} className='px-4 py-2 rounded-full inline-block'>Testimonial</a>
                
            </ul>
        </div>
    </nav>
  )
}

export default Navbar