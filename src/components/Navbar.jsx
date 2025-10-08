import React from "react";
import { Search } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 ">
        <div className="flex items-center justify-between h-16">
          <div>
            <a href="#" className="flex text-2xl font-bold text-black">
              <img
                src="/byway.png"
                alt="byway logo"
                className="h-8 w-auto object-contain"
              />
              <span>Byway</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search courses"
                className="w-80 lg:w-[30rem] pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black transition-all duration-300 ease-in-out"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
            <a href="#" className="font-medium text-gray-700 hover:text-black">
              Courses
            </a>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href="#"
              className="px-5 py-2 text-gray-900 font-semibold bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Login
            </a>
            <a
              href="#"
              className="px-5 py-2 text-white font-semibold bg-gray-900 rounded-md hover:bg-gray-800"
            >
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
