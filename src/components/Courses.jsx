import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { getCourses } from '../services/courseService'; 

const API_BASE_URL = 'https://localhost:7104';

const StarRating = ({ rating }) => {
    const totalStars = 5;
    return (
      <div className="flex items-center">
        {[...Array(totalStars)].map((_, index) => (
          <Star key={index} size={18} className={index < rating ? "text-yellow-400 fill-current" : "text-gray-300"} />
        ))}
      </div>
    );
};

const CourseCard = ({ image, category, title, instructor, rating, totalHours, level, price }) => {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
            <img src={`${API_BASE_URL}${image}`} alt={title} className="w-full h-40 object-cover" />
            <span className="absolute top-3 left-3 bg-white text-gray-800 text-xs font-semibold px-2 py-1 rounded">
                {category}
            </span>
            </div>
            <div className="p-4">
            <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
            <p className="text-sm text-gray-600 mb-2">By {instructor}</p>
            <div className="mb-3">
                <StarRating rating={rating} />
            </div>
            <p className="text-xs text-gray-500 mb-4">
                {`${totalHours} Total Hours. ${level}`}
            </p>
            <p className="text-xl font-semibold text-gray-900">${price}</p>
            </div>
        </div>
    );
};

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopCourses = async () => {
      try {
        const responseData = await getCourses();
        if (responseData && responseData.items) {
          const topCourses = responseData.items
            .sort((a, b) => b.rating - a.rating) 
            .slice(0, 4);                       

          setCourses(topCourses);
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTopCourses();
  }, []);

  if (loading) {
    return <div>Loading top courses...</div>;
  }

  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold text-gray-900">Top Rated Courses</h2>
          <a href="#" className="text-blue-600 font-semibold hover:underline">See All</a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <CourseCard 
              key={course.id}
              title={course.name}
              category={course.categoryName}
              instructor={course.instructorName}
              image={course.imagePath}
              rating={course.rating}
              totalHours={course.totalHours}
              level={course.level}
              price={course.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;