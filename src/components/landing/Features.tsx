import React from 'react';
import { Code, Video, BarChart3 } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-100">
    <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
      <div className="text-primary">
        {icon}
      </div>
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export const Features: React.FC = () => {
  const features = [
    {
      icon: <Code size={28} />,
      title: 'Practice Problems',
      description: 'Solve coding challenges across various difficulty levels and topics.',
    },
    {
      icon: <Video size={28} />,
      title: 'Mock Interviews',
      description: 'Simulate real interview scenarios with timed practice sessions.',
    },
    {
      icon: <BarChart3 size={28} />,
      title: 'Track Progress',
      description: 'Monitor your improvement with detailed analytics and insights.',
    },
  ];

  return (
    <section className="w-full py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
