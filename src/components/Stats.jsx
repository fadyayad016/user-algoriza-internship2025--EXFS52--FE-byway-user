import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const statsData = [
  { value: 250, suffix: '+', label: 'Video Courses' },
  { value: 1000, suffix: '+', label: 'Active Students' },
  { value: 15, suffix: '+', label: 'Expert Instructors' },
  { value: 2400, suffix: '+', label: '5-Star Reviews' },
];

const Stats = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="bg-white py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Use Tailwind's divide utility for the vertical lines */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y-2 md:divide-y-0 md:divide-x-2 divide-gray-100 text-center">
          {statsData.map((stat, index) => (
            <div key={index} className="py-6 md:py-0">
              <p className="text-4xl font-extrabold text-gray-900">
                {inView ? (
                  <CountUp 
                    start={0} 
                    end={stat.value} 
                    duration={2.5} 
                    separator="," 
                    suffix={stat.suffix} 
                  />
                ) : (
                  `0${stat.suffix || ''}`
                )}
              </p>
              <p className="mt-2 text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;