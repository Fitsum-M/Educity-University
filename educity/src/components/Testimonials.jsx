import React, { useRef, useState } from 'react'
import Title from './Title'
import user_1 from '../assets/user-1.png'
import user_2 from '../assets/user-2.png'
import user_3 from '../assets/user-3.png'
import user_4 from '../assets/user-4.png'

const Testimonials = () => {
  const slider = useRef();
  const [tx, setTx] = useState(0);

  const slideForward = () => {
    // On mobile we can go up to -75 (4 cards), on desktop up to -50 (2 visible)
    // To keep it simple, -75 ensures you can always reach the last card
    if (tx > -75) { 
      const newTx = tx - 25;
      setTx(newTx);
      slider.current.style.transform = `translateX(${newTx}%)`;
    }
  }

  const slideBackward = () => {
    if (tx < 0) {
      const newTx = tx + 25;
      setTx(newTx);
      slider.current.style.transform = `translateX(${newTx}%)`;
    }
  }

  const users = [
    { name: "William Jackson", image: user_1, place: "Edusity, USA", text: "Choosing to pursue my degree here was one of the best decisions I've ever made. The supportive community and state-of-the-art facilities have truly surpassed my expectations." },
    { name: "Emily Williams", image: user_2, place: "Edusity, UK", text: "The curriculum is challenging but incredibly rewarding. I feel prepared for my career thanks to the amazing mentors and hands-on learning experiences." },
    { name: "James Bennett", image: user_3, place: "Edusity, Canada", text: "The diversity on campus is inspiring. I've learned so much not just from my professors, but from my peers who come from all walks of life." },
    { name: "Sophia Martinez", image: user_4, place: "Edusity, Spain", text: "The university's focus on innovation and research gave me opportunities I wouldn't have found elsewhere. It's a place where your ideas are valued." },
  ];

  return (
    <div id='testimonials' className='max-w-7xl mx-auto px-10 md:px-20 py-16 relative'>
      <Title subTitle="TESTIMONIALS" title="What Student Says"/>

      <button 
        className='absolute top-[60%] left-0 md:left-5 -translate-y-1/2 bg-blue-600 text-white w-10 h-10 rounded-full z-10 hover:bg-blue-800 transition-all shadow-lg flex items-center justify-center'
        onClick={slideBackward}
      > ← </button>
      
      <button 
        className='absolute top-[60%] right-0 md:right-5 -translate-y-1/2 bg-blue-600 text-white w-10 h-10 rounded-full z-10 hover:bg-blue-800 transition-all shadow-lg flex items-center justify-center'
        onClick={slideForward}
      > → </button>
      <div className='overflow-hidden mt-10 '>
        <ul ref={slider} className='flex w-[400%] md:w-[200%] transition-transform duration-500 list-none p-0 m-0'>
          
          {users.map((user, index) => (
            <li key={index} className='w-full md:w-1/2 px-2 md:px-5'>
              <div className='bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 h-full flex flex-col'>
                <div className='flex items-center gap-4 mb-5'>
                  <img 
                    src={user.image} 
                    alt={user.name} 
                    className='w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-blue-600 object-cover'
                  />
                  <div>
                    <h3 className='text-blue-700 font-bold text-base md:text-lg leading-tight'>{user.name}</h3>
                    <span className='text-gray-500 text-xs md:text-sm'>{user.place}</span>
                  </div>
                </div>
                <p className='text-gray-600 text-sm md:text-base leading-relaxed italic'>"{user.text}"</p>
              </div>
            </li>
          ))}

        </ul>
      </div>
    </div>
  )
}

export default Testimonials