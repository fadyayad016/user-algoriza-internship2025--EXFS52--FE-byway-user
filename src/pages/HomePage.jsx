

import React from 'react';

import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Stats from '../components/Stats.jsx';
import Categories from '../components/Categories.jsx';
import Courses from '../components/Courses.jsx';
import Instructors from '../components/Instructors.jsx';
import Testimonials from '../components/Testimonials.jsx';
import BecomeInstructorCTA from '../components/BecomeInstructorCTA.jsx';
import Footer from '../components/Footer.jsx';

const HomePage = () => {
  return (
    <div className="bg-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Categories />
        <Courses />
        <Instructors />
        <Testimonials />
        <BecomeInstructorCTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;

