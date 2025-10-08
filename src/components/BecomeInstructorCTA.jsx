import React from 'react';

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 transition-transform group-hover:translate-x-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const LandingFeatures = () => {
  const instructorImg = '/instuctor1png.png';
  const studentImg = '/instructor2.png';

  return (
    <section className="bg-gray-50 font-sans">
      <div className="container mx-auto max-w-6xl px-6 py-24 space-y-24">
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative flex justify-center">
            <div className="absolute w-10/12 h-full rounded-3xl top-0 left-1/2 -translate-x-1/2"></div>
            <img 
              src={instructorImg} 
              alt="An instructor smiling" 
              className="relative z-10 w-full max-w-xs md:max-w-sm"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Become an Instructor
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love.
            </p>
            <button className="group inline-flex items-center gap-3 bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors duration-300">
              Start Your Instructor Journey
              <ArrowIcon />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left md:order-1">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Transform your life through education
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Learners around the world are launching new careers, advancing in their fields, and enriching their lives.
            </p>
            <button className="group inline-flex items-center gap-3 bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors duration-300">
              Checkout Courses
              <ArrowIcon />
            </button>
          </div>
          <div className="relative flex justify-center md:order-2">
            <div className="absolute w-10/12 h-full rounded-3xl top-0 left-1/2 -translate-x-1/2"></div>
            <img 
              src={studentImg} 
              alt="A student learning on a laptop" 
              className="relative z-10 w-full max-w-xs md:max-w-sm"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default LandingFeatures;