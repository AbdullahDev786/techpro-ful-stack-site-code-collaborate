import React from 'react';
import { Link } from 'react-router-dom';

const teamMembers = [
  {
    id: 1,
    name: 'Ahmed Hassan',
    designation: 'SEO Expert',
    image: 'https://via.placeholder.com/300x300?text=Ahmed'
  },
  {
    id: 2,
    name: 'Sara Khan',
    designation: 'Lead Developer',
    image: 'https://via.placeholder.com/300x300?text=Sara'
  },
  {
    id: 3,
    name: 'Ali Abbas',
    designation: 'Digital Marketer',
    image: 'https://via.placeholder.com/300x300?text=Ali'
  },
  {
    id: 4,
    name: 'Fatima Ahmed',
    designation: 'UI/UX Designer',
    image: 'https://via.placeholder.com/300x300?text=Fatima'
  }
];

export default function TeamSnapshot() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our talented professionals are dedicated to delivering excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-blue-600 text-sm font-medium">{member.designation}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/team"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Meet Our Full Team
          </Link>
        </div>
      </div>
    </section>
  );
}
