import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-gradient-to-br from-primary-50 to-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Ace Your Placement
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-10">
          Practice, assess, and prepare for your dream job
        </p>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-primary hover:bg-primary-600 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Get Started
        </button>
      </div>
    </section>
  );
};
