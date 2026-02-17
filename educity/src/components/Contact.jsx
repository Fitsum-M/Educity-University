import React from 'react'
import msg_icon from '../assets/msg-icon.png'
import mail_icon from '../assets/mail-icon.png'
import phone_icon from '../assets/phone-icon.png'
import location_icon from '../assets/location-icon.png'
import Title from './Title'

const Contact = () => {
  return (
    <div id='contact'>
      <Title subTitle="CONTACT US" title="Get In Touch"/>
      
      <div  className='max-w-6xl mx-auto px-5 md:px-10 py-10 flex flex-col md:flex-row items-start justify-between gap-10 mt-5'>
        
        {/* LEFT SIDE: Contact Info */}
        <div className='w-full md:w-[45%]'>
          <div className='flex items-center gap-3 mb-4'>
            <h2 className='text-[#212ea0] text-2xl md:text-3xl font-bold'>Send us a message</h2>
            <img src={msg_icon} alt="message icon" className='w-8' />
          </div>

          <p className='text-gray-600 leading-relaxed mb-8'>
            Feel free to reach out through the contact form or find our contact 
            information below. Your feedback, questions, and suggestions are 
            important to us.
          </p>

          <div className='flex flex-col space-y-6'>
            <div className='flex items-center'>
              <img src={mail_icon} alt="" className='w-6 mr-4' />
              <span className='text-slate-700 font-medium'>Contact@Fitsum.dev</span>
            </div>
            <div className='flex items-center'>
              <img src={phone_icon} alt="" className='w-6 mr-4' />
              <span className='text-slate-700 font-medium'>+1 123-456-7890</span>
            </div>
            <div className='flex items-start'>
              <img src={location_icon} alt="" className='w-6 mr-4 mt-1' />
              <span className='text-slate-700 font-medium'>
                77 Massachusetts Ave, Cambridge<br/>MA 02139, United States
              </span>
            </div>
          </div>
        </div>

        <div className='w-full md:w-[50%]'>
          <form className="text-sm text-slate-800">
            <label className="font-medium">Full Name</label>
            <div className="flex items-center mt-2 mb-4 h-12 pl-3 border border-slate-300 rounded-lg focus-within:ring-2 focus-within:ring-indigo-400 transition-all">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">

                <path d="M18.311 16.406a9.64 9.64 0 0 0-4.748-4.158 5.938 5.938 0 1 0-7.125 0 9.64 9.64 0 0 0-4.749 4.158.937.937 0 1 0 1.623.938c1.416-2.447 3.916-3.906 6.688-3.906 2.773 0 5.273 1.46 6.689 3.906a.938.938 0 0 0 1.622-.938M5.938 7.5a4.063 4.063 0 1 1 8.125 0 4.063 4.063 0 0 1-8.125 0" fill="#475569"/>

            </svg>
              <input type="text" className="h-full px-3 w-full outline-none bg-transparent" placeholder="Enter your full name" required />
            </div>

            <label className="font-medium">Phone Number</label>
            <div className="flex items-center mt-2 mb-4 h-12 pl-3 border border-slate-300 rounded-lg focus-within:ring-2 focus-within:ring-indigo-400 transition-all">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">

                <path d="M17.5 3.438h-15a.937.937 0 0 0-.937.937V15a1.563 1.563 0 0 0 1.562 1.563h13.75A1.563 1.563 0 0 0 18.438 15V4.375a.94.94 0 0 0-.938-.937m-2.41 1.874L10 9.979 4.91 5.313zM3.438 14.688v-8.18l5.928 5.434a.937.937 0 0 0 1.268 0l5.929-5.435v8.182z" fill="#475569"/>

            </svg>
              <input type="tel" className="h-full px-3 w-full outline-none bg-transparent" placeholder="Enter your phone number" required />
            </div>

            <label className="font-medium">Email Address</label>
            <div className="flex items-center mt-2 mb-4 h-12 pl-3 border border-slate-300 rounded-lg focus-within:ring-2 focus-within:ring-indigo-400 transition-all">
              <input type="email" className="h-full px-3 w-full outline-none bg-transparent" placeholder="Enter your email" required />
            </div>

            <label className="font-medium">Message</label>
            <textarea rows="5" className="w-full mt-2 p-4 bg-transparent border border-slate-300 rounded-lg resize-none outline-none focus:ring-2 focus:ring-indigo-400 transition-all" placeholder="Enter your message" required></textarea>

            <button type="submit" className="flex items-center justify-center gap-2 mt-6 bg-[#212ea0] hover:bg-black text-white py-3 px-10 rounded-full transition-all shadow-md">
              Submit Now
              <svg width="20" height="20" viewBox="0 0 21 20" fill="none">
                <path d="m18.038 10.663-5.625 5.625a.94.94 0 0 1-1.328-1.328l4.024-4.023H3.625a.938.938 0 0 1 0-1.875h11.484l-4.022-4.025a.94.94 0 0 1 1.328-1.328l5.625 5.625a.935.935 0 0 1-.002 1.33" fill="#fff"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact