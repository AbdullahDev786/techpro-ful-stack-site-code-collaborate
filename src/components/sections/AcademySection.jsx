import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Users } from 'lucide-react';

export default function AcademySection() {
  const courses = [
    {
      id: 1,
      title: 'SEO Course',
      description: 'Learn the fundamentals and advanced techniques of search engine optimization.',
      duration: '6 weeks',
      level: 'Beginner'
    },
    {
      id: 2,
      title: 'Digital Marketing Course',
      description: 'Master digital marketing strategies to grow your online presence.',
      duration: '8 weeks',
      level: 'Intermediate'
    },
    {
      id: 3,
      title: 'Web Development Course',
      description: 'Build modern, responsive websites using HTML, CSS, and JavaScript.',
      duration: '12 weeks',
      level: 'Beginner'
    },
    {
      id: 4,
      title: 'App Development Course',
      description: 'Create mobile applications for iOS and Android platforms.',
      duration: '14 weeks',
      level: 'Advanced'
    },
    {
      id: 5,
      title: 'E-Commerce Course',
      description: 'Launch and manage a successful online store business.',
      duration: '10 weeks',
      level: 'Intermediate'
    },
    {
      id: 6,
      title: 'Graphic Design Course',
      description: 'Master design principles and create stunning visual content.',
      duration: '8 weeks',
      level: 'Beginner'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Academy & Courses</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn from industry experts and advance your digital skills with our comprehensive courses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-32 flex items-center justify-center">
                <BookOpen size={48} className="text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock size={16} className="mr-2" />
                    {course.duration}
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {course.level}
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/academy"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Explore All Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
