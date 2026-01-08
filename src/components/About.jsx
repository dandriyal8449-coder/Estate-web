import React from 'react'
import { assets } from '../assets/assets'
import Title from './Title'
import { motion } from "motion/react"

const About = () => {
  return (
    <div className='flex flex-col items-center justify-center container mx-auto p-14 md:px-10 lg:px-16 w-full overflow-hidden' id='about'>
        <Title title="About " titleSpan="Our Brand" text="Passionate About Properties, Dedicated to Your Vision" />

        <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
        {/* -------left side------ */}
        <motion.img
        initial={{opacity: 0, x: -200}}
        whileInView={{opacity: 1, x: 0}}
        transition={{duration: 1, delay: 0.5}}
        viewport={{once: true}}
        src={assets.brand_img} className='w-full sm:w-1/2 max-w-lg' alt="" />
        {/* -------right side------ */}
        <motion.div 
        initial={{opacity: 0, x: 200}}
        whileInView={{opacity: 1, x: 0}}
        transition={{duration: 1, delay: 0.5}}
        viewport={{once: true}}
        className='flex flex-col items-center md:items-start mt-10 text-gray-700'>
            <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>10+</p>
                    <p className=''>Years of Excellence</p>
                </div>
                <div>
                    <p className='text-4xl  font-medium text-gray-800'>12+</p>
                    <p className=''>Projects Completed</p>
                </div>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>20+</p>
                    <p className=''>Mn. Sq. Ft. Delivered</p>
                </div><div>
                    <p className='text-4xl font-medium text-gray-800'>25+</p>
                    <p className=''>Ongoing Projects</p>
                </div>
            </div> 
            <div>
              <p className='my-10 max-w-lg'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              <button className='bg-indigo-500 text-white px-6 py-2 rounded'>Learn more</button>
            </div>
        </motion.div>
        </div>
    </div>
  )
}

export default About