import React from 'react';
import { FaFacebookF, FaGithub, FaGoogle, FaMicrosoft, FaXbox } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#141d2e] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="p-2 rounded-md mr-3">
                <img src="/byway.png" alt="byway logo" className="h-10 w-20" />
              </div>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Empowering learners through accessible and engaging online education.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Byway is a leading online learning platform dedicated to providing high-quality, flexible, and affordable educational experiences.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Get Help</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Contact Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Latest Articles</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Programs</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Art & Design</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Business</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">IT & Software</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Languages</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Programming</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-slate-400">
              <li>Address: 123 Main Street, Anytown, CA 12345</li>
              <li>Tel: +(123) 456-7890</li>
              <li>Mail: bywayedu@webkul.in</li>
            </ul>
            <div className="flex space-x-3 mt-6">
              <a href="#" className="bg-white text-[#141d2e] p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <FaFacebookF size={16} />
              </a>
              <a href="#" className="bg-white text-[#141d2e] p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <FaGithub size={16} />
              </a>
              <a href="#" className="bg-white text-[#141d2e] p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <FaGoogle size={16} />
              </a>
              <a href="#" className="bg-white text-[#141d2e] p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <FaMicrosoft size={16} />
              </a>
              <a href="#" className="bg-white text-[#141d2e] p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <FaXbox size={16} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;