import React from 'react';
import { Award, TrendingUp, Shield } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Award,
      title: 'Experienced Team',
      description: 'Our team consists of industry experts with years of experience in their respective fields.'
    },
    {
      icon: TrendingUp,
      title: 'Result-Driven Approach',
      description: 'We focus on delivering measurable results that directly impact your business growth.'
    },
    {
      icon: Shield,
      title: 'Quality & Reliability',
      description: 'We maintain the highest standards of quality and reliability in all our projects and services.'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover what sets us apart from the competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
                <Icon className="text-blue-600 mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
