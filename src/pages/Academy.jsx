import React from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Section from '../components/ui/Section'

const courses = [
  { id: 1, title: 'SEO Course', desc: 'Fundamentals and advanced SEO techniques.', duration: '6 weeks', level: 'Beginner' },
  { id: 2, title: 'Digital Marketing Course', desc: 'Ads, social media and analytics.', duration: '8 weeks', level: 'Intermediate' },
  { id: 3, title: 'Web Development Course', desc: 'HTML, CSS, JS and React basics.', duration: '12 weeks', level: 'Beginner' },
  { id: 4, title: 'App Development Course', desc: 'Mobile app development workflows.', duration: '14 weeks', level: 'Advanced' },
  { id: 5, title: 'E-Commerce Course', desc: 'Build and grow online stores.', duration: '10 weeks', level: 'Intermediate' },
  { id: 6, title: 'Graphic Design Course', desc: 'Design principles and tools.', duration: '8 weeks', level: 'Beginner' }
]

export default function Academy() {
  return (
    <Section title="Academy & Courses" subtitle="Our courses are structured for practical learning and real-world projects.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map(c => (
          <Card key={c.id} title={c.title} subtitle={c.desc} footer={<div className="flex items-center justify-between"><span className="text-sm text-gray-500">{c.duration}</span><Badge>{c.level}</Badge></div>}>
            <div className="flex justify-between items-center">
              <Link to={`/academy/${c.id}`} className="text-blue-600 hover:underline">View Details</Link>
              <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded">Enroll Now</button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
