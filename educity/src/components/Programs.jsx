import React from 'react'
import program_1 from '../assets/program-1.png'
import program_2 from '../assets/program-2.png'
import program_3 from '../assets/program-3.png'
import Title from './Title'
// Import icons (or use SVGs as shown below)
import { FaGraduationCap, FaBookOpen, FaUserGraduate } from 'react-icons/fa'

const Programs = () => {
  const data = [
    { img: program_1, text: "Graduation Degree", icon: <FaGraduationCap size={40} /> },
    { img: program_2, text: "Masters Degree", icon: <FaBookOpen size={40} /> },
    { img: program_3, text: "Post Graduation", icon: <FaUserGraduate size={40} /> },
  ]

  return (
    <div id="programs">
     <Title subTitle="Our Programs" title="What We Offer" />
    <div id="programs" className='flex flex-col md:flex-row items-center justify-between gap-8 px-6 md:px-20 py-16'>
     
      {data.map((item, index) => (
        <div key={index} className='relative group w-full md:w-1/3 cursor-pointer overflow-hidden rounded-lg'>
          
          <img 
            src={item.img} 
            alt={item.text} 
            className='w-full block rounded-lg transition-transform duration-500 group-hover:scale-110' 
          />
          <div className='absolute inset-0 bg-blue-600/70 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-60 transition-opacity duration-500'>
            
            <div className='mb-2'>
              {item.icon}
            </div>
            <p className='font-semibold text-lg uppercase'>{item.text}</p>
          </div>

        </div>
      ))}

    </div>
    </div>
  )
}

export default Programs