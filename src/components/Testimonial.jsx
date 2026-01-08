import React from 'react'
import Title from './Title'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from "motion/react"

const Testimonial = () => {
    return (
        <motion.div 
        initial={{opacity: 0, x: -200}}
        whileInView={{opacity: 1, x: 0}}
        transition={{duration: 1.5, delay: 1}}
        viewport={{once: true}}
        className='container mx-auto py-4 px-6 md:px-10 lg:px-16 w-full overflow-hidden' id='testimonial'>
            <Title title="Customer " titleSpan="Testimonials" text="Real Stories from Those Who Found Home with Us" />

            <div className='flex flex-wrap gap-8 justify-center'>
                {testimonialsData.map((testimonial, index) =>(
                    <div key={index} className='max-w-[340px] shadow-xl rounded-xl px-8 py-12 text-center'>
                        <img src={testimonial.image} className='w-20 h-20 rounded-full mx-auto mb-4' alt="" />
                        <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
                        <p className='text-gray-500 mb-4 text-sm'>{testimonial.title}</p>
                        <div className='flex justify-center gap-1 text-red-500 mb-4'>
                            {Array.from({length: testimonial.rating}, (item, index) =>(
                                <img key={index} src={assets.star_icon}/>
                            ))}
                        </div>
                        <p className='text-gray-600'>{testimonial.text}</p>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}

export default Testimonial