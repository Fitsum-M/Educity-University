import React from 'react'
import Title from './Title'
import gallery_1 from '../assets/gallery-1.png'
import gallery_2 from '../assets/gallery-2.png'
import gallery_3 from '../assets/gallery-3.png'
import gallery_4 from '../assets/gallery-4.png'

const Campus = () => {
  return (
    <div>
      <Title subTitle="GALLERY" title="Campus Photos"/>
      <div id='campus' className='max-w-7xl mx-auto px-5 md:px-20 py-10 mt-5'>
  {/* Using a grid: 2 columns on small screens, 4 columns on desktop */}
  <div className='grid grid-cols-2 md:grid-cols-4 gap-5 items-stretch'>
    
    <img src={gallery_1} alt="Campus 1" className='w-full h-full object-cover rounded-xl shadow-sm hover:scale-105 transition-transform duration-300' />
    
    <img src={gallery_2} alt="Campus 2" className='w-full h-full object-cover rounded-xl shadow-sm hover:scale-105 transition-transform duration-300' />
    
    <img src={gallery_3} alt="Campus 3" className='w-full h-full object-cover rounded-xl shadow-sm hover:scale-105 transition-transform duration-300' />
    
    <img src={gallery_4} alt="Campus 4" className='w-full h-full object-cover rounded-xl shadow-sm hover:scale-105 transition-transform duration-300' />
    
  </div>
  <div className='text-center py-10'>
  <button className="bg-[#212ea0] text-white px-8 py-3.5 rounded-full font-medium flex items-center gap-2 mx-auto hover:bg-[#1a2480] transition-all duration-300 shadow-md active:scale-95">
    See More 
    <span className="text-xl">&rarr;</span>
  </button>
</div>
</div>
    </div>
  )
}

export default Campus
