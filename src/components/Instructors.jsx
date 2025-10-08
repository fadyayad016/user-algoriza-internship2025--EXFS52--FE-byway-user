import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, AlertCircle, Loader } from 'lucide-react';
import { fetchInstructors } from '../services/instructorService'; // Adjust the import path as needed

const API_BASE_URL = 'https://localhost:7104';

const getJobTitle = (jobTitleId) => {
  switch (jobTitleId) {
    case 0:
      return 'Full-Stack Developer';
    case 1:
      return 'Frontend Developer';
    case 2:
      return 'Backend Developer';
    case 3:
      return 'UI/UX Designer'; 
    default:
      return 'Instructor'; 
  }
};

const InstructorCard = ({ image, name, jobTitle, rating }) => (
  <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
    <img src={image} alt={name} className="w-full h-44 object-cover" />
    <div className="p-4">
      <h3 className="font-bold text-lg text-gray-800">{name}</h3>
      <p className="text-sm  font-medium mb-3 truncate">{jobTitle}</p>
      <div className="flex items-center text-sm">
        <div className="flex items-center text-gray-800">
          <Star size={16} className="text-yellow-400 fill-current mr-1" />
          <span className="font-semibold">{rating.toFixed(1)}</span>
        </div>
        <span className="mx-2 text-gray-300">|</span>
        <span className="text-gray-500">2400 Students</span>
      </div>
    </div>
  </div>
);

const Instructors = () => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadInstructors = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchInstructors({ page: 1, pageSize: 5 });
        setInstructors(data.items);
      } catch (err) {
        setError('Failed to fetch instructors. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadInstructors();
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="col-span-full flex justify-center items-center h-48">
          <Loader className="animate-spin h-8 w-8 text-blue-600" />
          <p className="ml-2">Loading Instructors...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="col-span-full flex justify-center items-center h-48 bg-red-50 text-red-700 p-4 rounded-lg">
          <AlertCircle className="h-6 w-6 mr-2" />
          <p>{error}</p>
        </div>
      );
    }
    
    return instructors.map((instructor) => (
      <InstructorCard
        key={instructor.id}
        name={instructor.name}
        jobTitle={getJobTitle(instructor.jobTitle)}
        rating={instructor.rating}
        image={`${API_BASE_URL}${instructor.imagePathUrl}`}
      />
    ));
  };
  
  return (
    <section className=" py-16">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Top Instructors</h2>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-md bg-gray-100 shadow-sm text-gray-600 hover:bg-gray-50 transition-colors">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md bg-gray-100 shadow-sm text-gray-600 hover:bg-gray-50 transition-colors">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {renderContent()}
        </div>
      </div>
    </section>
  );
};

export default Instructors;