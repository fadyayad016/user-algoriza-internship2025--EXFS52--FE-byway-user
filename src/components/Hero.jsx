import React from 'react';

const Hero = () => {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Unlock Your Potential<br />with Byway
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
              Welcome to Byway, where learning knows no bounds. We believe that
              education is the key to personal and professional growth, and we're here to
              guide you on your journey to success.
            </p>
            <div className="flex justify-center md:justify-start">
              <button className="bg-blue-600 text-white font-medium py-3 px-8 rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
                Start your journey
              </button>
            </div>
          </div>

          {/* Right Column: Image Collage */}
          <div className="relative h-[450px] md:h-[550px] flex items-center justify-center">
            
            {/* Decorative Dots Pattern */}
            <div className="absolute w-[200px] h-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="absolute grid grid-cols-8 gap-x-4 gap-y-3 w-full h-full">
                    {Array.from({ length: 48 }).map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                    ))}
                </div>
            </div>

            {/* Image 1: Student with Backpack (Blue Circle) */}
            <div className="absolute top-0 right-0 md:right-10 transform translate-y-4 z-10">
              <div className="w-48 h-48 rounded-full overflow-hidden bg-blue-500 p-2 shadow-lg">
                <img 
                  src="/hero1.png" 
                  alt="Student with backpack" 
                  className="w-full h-full object-cover rounded-full" 
                />
              </div>
            </div>
            
            {/* Image 2: Graduated Student (Red Circle) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-[calc(100%+2rem)] -translate-y-1/2 z-20 md:left-1/4 md:-translate-x-1/2">
              <div className="w-52 h-52 rounded-full overflow-hidden bg-red-500 p-2 shadow-lg">
                <img 
                  src="/hero2.png" 
                  alt="Graduated student" 
                  className="w-full h-full object-cover rounded-full" 
                />
              </div>
            </div>
            
            {/* Image 3: Girl with book (Yellow Circle) */}
            <div className="absolute bottom-0 right-10 z-10">
              <div className="w-44 h-44 rounded-full overflow-hidden bg-yellow-400 p-2 shadow-lg">
                <img 
                  src="/hero3.png" 
                  alt="Girl with book" 
                  className="w-full h-full object-cover rounded-full" 
                />
              </div>
            </div>

            {/* Small black circle icon */}
            <div className="absolute top-1/2 right-1/2 translate-x-[calc(100%+1rem)] -translate-y-1/2 w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center z-20 shadow-xl">
               <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            </div>

            {/* Floating community card */}
            <div 
              className="absolute bg-white p-3 rounded-xl shadow-xl flex items-center space-x-3 z-30" 
              style={{ bottom: '10%', right: '30%' }}
            >
              <div className="flex -space-x-3 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="/hero4.png" alt="Avatar"/>
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="/hero5.png" alt="Avatar"/>
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="/hero6.png" alt="Avatar"/>
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="/hero7.png" alt="Avatar"/>
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-800">Join our community of</p>
                <p className="font-bold text-xs text-gray-600">1200+ Students</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;