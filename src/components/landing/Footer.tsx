import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-8 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
