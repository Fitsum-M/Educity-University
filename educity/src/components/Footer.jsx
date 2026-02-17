import React from 'react'

const Footer = () => {
  return (
    <div className='max-w-7xl mx-auto px-10 md:px-20 py-6 flex flex-col md:flex-row items-center justify-between border-t border-gray-300 mt-10 text-slate-700 text-sm'>
    
    <div>
        <p>© 2024 Edusity. All rights reserved.</p>
    </div>
    <div className='flex gap-6 mt-4 md:mt-0'>
        <p className='cursor-pointer hover:text-blue-800 transition-colors'>Terms of Service</p>
        <p className='cursor-pointer hover:text-blue-800 transition-colors'>Privacy Policy</p>
    </div>

</div>
  )
}

export default Footer
