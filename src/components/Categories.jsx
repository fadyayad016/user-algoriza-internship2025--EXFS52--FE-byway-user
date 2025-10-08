import React, { useState, useEffect } from 'react';
import {
    Telescope, Server, Briefcase, Atom, ChevronLeft, ChevronRight,
    Database, GitBranch, PenTool, Settings
} from 'lucide-react';
import { fetchCategories } from '../services/categoryService';

const CATEGORY_ICONS = {
    'fullstack': <Telescope className="h-8 w-8 text-blue-500" />,
    'backend': <Server className="h-8 w-8 text-blue-500" />,
    'frontend': <Briefcase className="h-8 w-8 text-blue-500" />,
    'ux/ui design': <Atom className="h-8 w-8 text-blue-500" />,
    'data science': <Database className="h-8 w-8 text-blue-500" />,
    'devops': <GitBranch className="h-8 w-8 text-blue-500" />,
    'graphic design': <PenTool className="h-8 w-8 text-blue-500" />,
    'default': <Settings className="h-8 w-8 text-gray-400" />
};

const getIconForCategory = (categoryName) => {
    return CATEGORY_ICONS[categoryName.toLowerCase()] || CATEGORY_ICONS.default;
};


const CategoryCard = ({ icon, name, courses }) => (
    <div className="p-2">
        <div className="bg-white p-6 rounded-2xl text-center transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 h-full">
            <div className="inline-block bg-blue-500/10 p-4 rounded-full mb-4">
                {icon}
            </div>
            <h3 className="font-bold text-lg text-gray-900">{name}</h3>
            <p className="text-gray-500 text-sm">{courses} Courses</p>
        </div>
    </div>
);

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [scrollIndex, setScrollIndex] = useState(0);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await fetchCategories();
                setCategories(data);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
        };
        loadCategories();
    }, []);
    
    const itemsPerPage = 4;
    const maxScrollIndex = categories.length > itemsPerPage ? Math.ceil(categories.length / itemsPerPage) - 1 : 0;

    const handleNext = () => {
        setScrollIndex((prevIndex) => Math.min(prevIndex + 1, maxScrollIndex));
    };

    const handlePrev = () => {
        setScrollIndex((prevIndex) => Math.max(prevIndex - 1, 0));
    };

    return (
        <section className="bg-white py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl font-semibold text-gray-900">Top Categories</h2>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handlePrev}
                            disabled={scrollIndex === 0}
                            className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={scrollIndex === maxScrollIndex}
                            className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden">
                    <div
                        className="grid grid-flow-col auto-cols-[100%] sm:auto-cols-[50%] lg:auto-cols-[25%] transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${scrollIndex * 100}%)` }}
                    >
                        {categories.map((category) => (
                            <CategoryCard
                                key={category.id} 
                                name={category.name}
                                courses={category.courseCount || 0}
                                icon={getIconForCategory(category.name)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Categories;