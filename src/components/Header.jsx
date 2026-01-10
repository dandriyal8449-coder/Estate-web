import React from 'react'
import Navbar from './Navbar'
import { motion } from "motion/react"
import {header_img} from '../assets/assets'

const Header = () => {
  return (
    <header className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden' style={{backgroundImage: `url(${header_img})`}} id='header'>
        <Navbar />

        <motion.div
        initial={{opacity: 0, y: 100}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 1.5}}
        viewport={{once: true}}
         className='container text-center mx-auto py-4 px-6 md:px-10 lg:px-16 text-white'>
            <h2 className='text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold'>Explore homes that fit your dreams</h2>
            <div className='space-x-6 mt-16'>
                <a href="#project" className='border border-white px-8 py-3 rounded'>Projects</a>
                <a href="#contact" className='bg-blue-500 px-8 py-3 rounded'>Contact Us</a>
            </div>
        </motion.div>
    </header>
  )
}

export default Header