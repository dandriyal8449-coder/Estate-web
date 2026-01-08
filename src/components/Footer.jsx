import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-6 md:px-20 lg:px-32 w-full bg-gray-900 overflow-hidden' id='footer'>
        <div className='container mx-auto flex flex-col md:flex-row justify-between items-start '>
            <div className='w-full md:w-1/3 mb-8 md:mb-0'>
                <img src={assets.logo_dark} alt="" />
                <p className='text-gray-400 mt-4'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.</p>
            </div>
            <div className='w-full md:w-1/5 mb-8 md:mb-0 '>
                <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
                <ul className='flex flex-col gap-2 text-gray-400'>
                    <a href="#header" className='hover:text-white'>Home</a>
                    <a href="#about" className='hover:text-white'>About Us</a>
                    <a href="#contact" className='hover:text-white'>Contact Us</a>
                    <a href="#" className='hover:text-white'>Privacy Policy</a>
                </ul>
            </div>
            <div className='w-full md:w-1/3'>
                <h3 className='text-white text-lg font-bold mb-4'>Subscribe to our newsletter</h3>
                <p className='text-gray-400 mb-4 max-w-80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
                <div className='flex gap-2'>
                    <input type="email" placeholder='Enter your email' className='p-2 rounded bg-gray-800 border border-gray-700 text-gray-400 focus:outline-none  md:w-auto' />
                    <button className='bg-blue-500 text-white rounded py-2 px-4'>Subscribe</button>
                </div>
            </div>
        </div>
        <div className='text-center text-gray-500 border-t border-gray-700 py-4 mt-10 '>
            Copyright 2025 Estate. All Right Reserved. &copy; 
        </div>
    </div>
  )
}

export default Footer