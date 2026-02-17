import React, { useState } from 'react'
import about_png from '../assets/about.png'
import play_icon from '../assets/play-icon.png'
import Title from './Title'

const About = () => {
  const [playVideo, setPlayVideo] = useState(false);
  const videoId = "ogJpthfXMdo";

  return (
    <div id="about" className='max-w-7xl mx-auto px-30 py-15 flex flex-col md:flex-row items-stretch gap-12 mt-5'>
      
      {/* LEFT SIDE: Image Section (flex-1 makes it 50% width) */}
      <div className='relative flex-1 cursor-pointer group' onClick={() => setPlayVideo(true)}>
        <img 
            src={about_png} 
            alt="About" 
            className='w-full h-full rounded-xl object-cover shadow-lg' 
        />
        {/* Play Icon - Centered perfectly */}
        <div className='absolute inset-0 flex items-center justify-center'>
            <img 
                src={play_icon} 
                alt="Play" 
                className='w-20 h-20 transition-transform group-hover:scale-110' 
            />
        </div>
      </div>

      {/* RIGHT SIDE: Text Section (flex-1 makes it 50% width) */}
      <div className='flex-1 flex flex-col justify-center'>
        <Title subTitle="About Us" title="Nurturing Tomorrow's Leaders Today"/>
        <div className='text-gray-600 leading-relaxed'>
          <p className='mb-5'>
            Embark on a transformative educational journey with our university's comprehensive education programs. Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education.
          </p>
          <p className='mb-5'>
            With a focus on innovation, hands-on learning, and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms, schools, and communities.
          </p>
          <p>
            Whether you aspire to become a teacher, administrator, counselor, or educational leader, our diverse range of programs offers the perfect pathway to achieve your goals.
          </p>
        </div>
      </div>

      {/* YOUTUBE MODAL OVERLAY */}
      {playVideo && (
        <div 
          className="fixed inset-0 bg-black/90 z-[1000] flex items-center justify-center p-4 md:p-20"
          onClick={() => setPlayVideo(false)}
        >
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
            <button 
              className="absolute -top-12 right-0 text-white text-2xl font-bold hover:text-red-500"
              onClick={() => setPlayVideo(false)}
            >
              Close ✕
            </button>
            <iframe 
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`} 
              title="University Life Video" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  )
}

export default About