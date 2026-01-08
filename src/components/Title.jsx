import React from 'react'
import { motion } from "motion/react"

const Title = ({title, text, titleSpan}) => {
  return (
    <motion.div 
    initial={{opacity:0, y:40}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 0.5}}
    viewport={{once: true}}
    className='container mx-auto flex flex-col items-center justify-center py-4 px-6 md:px-10 lg:px-16'>
    <h1 className='text-2xl sm:text-4xl font-bold mb-2'>{title}<span className='underline underline-offset-4 decoration-1 text-gray-700'>{titleSpan}</span></h1>
        <p className='text-gray-500 max-w-80 text-center mb-8'>{text}</p>
    </motion.div>
  )
}

export default Title