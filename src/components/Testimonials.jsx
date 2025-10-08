import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonialData = {
    name: "Jane Doe",
    title: "Designer",
    quote: "Byway's tech courses are top-notch! As someone who's always looking to stay ahead in the rapidly evolving tech world, I appreciate the up-to-date content and engaging multimedia.",
};

const testimonialsData = Array(3).fill(testimonialData);

const TestimonialCard = ({ quote, name, title }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-6xl text-blue-500 font-serif leading-none h-10">“</div>
        <p className="text-gray-600 mt-2 mb-6">{quote}</p>
        <div className="flex items-center">
            <img src= "\public\Testimonials.jpg" alt={name} className="w-12 h-12 rounded-full mr-4" />
            <div>
                <p className="font-semibold text-gray-900">{name}</p>
                <p className="text-gray-500">{title}</p>
            </div>
        </div>
    </div>
);

const Testimonials = () => {
    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-start mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                        What Our Customer Say
                        <br />
                        About Us
                    </h2>
                    <div className="flex items-center gap-3">
                        <button className="p-3 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button className="p-3 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 transition-colors">
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonialsData.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;