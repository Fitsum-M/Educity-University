import React from 'react'
import hero_png from '../assets/hero.png'

const Hero = () => {
  return (
    <div 
      id="hero" 
      className='flex flex-col items-center justify-center h-screen w-full bg-cover bg-center opecity-80'
      style={{ 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${hero_png})` 
      }}
    >
      <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
              We Ensure Better Education <br /> for a Better World
          </h1>
          <p className="max-w-2xl mx-auto text-sm md:text-lg mb-8">
              Our cutting-edge curriculum is designed to empower students with 
              the knowledge, skills, and experiences needed to excel in the field of education.
          </p>
          <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-all">
              Explore More &rarr;
          </button>
      </div>
    </div>
  )
}

export default Hero