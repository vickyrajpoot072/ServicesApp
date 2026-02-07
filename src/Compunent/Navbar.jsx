import React from 'react'

const Navbar = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100'>
      {/* Modern Navigation Bar */}
      <nav className='h-20 w-full bg-white shadow-lg flex items-center justify-between px-8 fixed top-0 left-0 right-0 z-50'>
        {/* Logo Section */}
        <div className='flex items-center gap-3'>
          <img 
            className='w-12 h-12 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105' 
            src="https://static.vecteezy.com/system/resources/previews/004/778/101/non_2x/minimal-qr-code-scanner-logo-scan-me-icon-concept-of-technology-for-quick-payment-or-tech-payment-method-with-white-background-vector.jpg" 
            alt="logo" 
          />
          <span className='text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>Brand</span>
        </div>

        {/* Navigation Links */}
        <ul className='flex items-center gap-12'>
          <a 
            href="#" 
            className='text-gray-700 font-semibold text-lg hover:text-blue-600 transition-colors duration-300 relative group'
          >
            Home
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300'></span>
          </a>
          <a 
            href="#" 
            className='text-gray-700 font-semibold text-lg hover:text-blue-600 transition-colors duration-300 relative group'
          >
            About
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300'></span>
          </a>
          <a 
            href="#" 
            className='text-gray-700 font-semibold text-lg hover:text-blue-600 transition-colors duration-300 relative group'
          >
            Contact
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300'></span>
          </a>
        </ul>

        {/* CTA Button */}
        <button className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1'>
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <div className='pt-32 px-8'>
        <div className='max-w-2xl'>
          <h1 className='text-5xl font-bold text-gray-900 mb-6 leading-tight'>
            Get in <span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>Touch With Us</span>
          </h1>
          <p className='text-xl text-gray-600 mb-8 leading-relaxed'>
            We'd love to hear from you. Whether you have a question or just want to say hi, feel free to reach out to our friendly team anytime.
          </p>
        </div>

        {/* Contact Buttons */}
        <div className='flex gap-4 mb-12'>
          <button className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:shadow-lg hover:-translate-y-1 flex items-center gap-2'>
            💬 VIA SUPPORT CHAT
          </button>
          <button className='bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:shadow-lg hover:-translate-y-1 flex items-center gap-2'>
            ☎️ VIA CALL
          </button>
        </div>

        {/* Contact Form */}
        <div className='max-w-md bg-white p-8 rounded-xl shadow-lg'>
          <h3 className='text-xl font-bold text-gray-900 mb-4'>Send us a Message</h3>
          <input 
            type='text' 
            placeholder='Your name' 
            className='w-full px-4 py-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all'
          />
          <input 
            type='email' 
            placeholder='Your email' 
            className='w-full px-4 py-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all'
          />
          <textarea 
            placeholder='Your message' 
            rows='4'
            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none'
          ></textarea>
          <button className='w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300'>
            Send Message
          </button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
