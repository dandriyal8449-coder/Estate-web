import React from 'react'
import Title from './Title'
import { assets, projectsData } from '../assets/assets'
import { motion } from "motion/react"

const Projects = () => {
  
  return (
    <motion.div 
    initial={{opacity: 0, x: 200}}
    whileInView={{opacity: 1, x: 0}}
    transition={{duration: 1.5, delay: 1}}
    viewport={{once: true}}
    className='container mx-auto py-4 pt-10 px-6 md:px-10 lg:px-16 my-4 w-full overflow-hidden' id='project'>
      <Title title="Projects " titleSpan= "Completed" text="Crafting Spaces, Building Legacies—Explore Our Portfolio"/>

      {/* slider buttons */}

        <div className='flex justify-end items-center mb-8'>
          <button className='p-3 bg-gray-200 rounded mr-2 cursor-pointer' aria-label='Previous Project' >
            <img src={assets.left_arrow} alt=""  />
          </button>

          <button className='p-3 bg-gray-200 rounded mr-2 cursor-pointer' aria-label='Next Project' >
            <img src={assets.right_arrow} alt=""  />
          </button>
        </div>

        {/* project slider container */}

        <div className='overflow-hidden slider-container'>
          <div className='flex gap-8 transition-transform duration-500 ease-in-out'>
            {projectsData.map((project, index)=>(
                <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
                  <img src={project.image} className='w-full h-auto mb-14'/>
                  <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                    <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                    <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>
                    <p className='text-gray-500 text-sm'>{project.price} |<span className='px-1'>{project.location}</span></p>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        </div>

    </motion.div>
  )
}

export default Projects