// Hero.tsx
import React from "react";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center items-center text-center px-4 ">
      <h1 className="text-3xl md:text-5xl font-bold text-red-500 mb-4">
        Discover Your Next Adventure with AI:
      </h1>

      <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-4">
        Personalized Itineraries at Your Fingertips
      </h2>

      <p className="text-base md:text-lg text-gray-600 max-w-xl mb-8">
        Your personal trip planner and travel curator, creating custom itineraries tailored to your interests and budget.
      </p>
<Link to={'/create-trip'}>
<button className="bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all duration-200">
        Get Started, It's Free
      </button>
      
      </Link>
      
    </section>
  );
};

export default Hero;
