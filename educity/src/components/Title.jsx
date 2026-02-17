import React from 'react'

const Title = ({ title, subTitle }) => {
  return (
    <div className='text-center space-y-2 my-12'>
      <p className='text-blue-600 font-semibold uppercase tracking-widest text-sm'>
        {subTitle}
      </p>
      <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>
        {title}
      </h2>
    </div>
  )
}

export default Title