import React from 'react'
import Card from '../components/ui/Card'
import Section from '../components/ui/Section'

const members = [
  {
    id: 1,
    name: 'Ahmed Hassan',
    role: 'SEO Expert',
    bio: 'Technical and content SEO specialist with measurable results.',
    recent: [{ title: 'Ecom SEO Boost', type: 'SEO', desc: 'Improved organic revenue by 40%.' }]
  },
  {
    id: 2,
    name: 'Sara Khan',
    role: 'Lead Developer',
    bio: 'Full-stack engineer focused on scalable architectures.',
    recent: [{ title: 'SaaS Platform', type: 'Web Dev', desc: 'Built a multi-tenant SaaS product.' }]
  },
  {
    id: 3,
    name: 'Ali Abbas',
    role: 'Digital Marketer',
    bio: 'Campaign-focused marketer driving conversions and ROI.',
    recent: [{ title: 'Campaign ROI 3x', type: 'Marketing', desc: 'Tripled ROI for a client.' }]
  }
]

export default function Team() {
  return (
    <Section title="Our Team" subtitle="Meet the core team and view recent work done by each member.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {members.map(m => (
          <Card key={m.id} title={m.name} subtitle={m.role}>
            <p className="text-gray-600">{m.bio}</p>

            <div className="mt-4">
              <h4 className="font-medium mb-2">Recent Work</h4>
              <div className="space-y-2">
                {m.recent.map((p, i) => (
                  <div key={i} className="border rounded p-3">
                    <div className="text-sm font-semibold">{p.title}</div>
                    <div className="text-xs text-gray-500">{p.type}</div>
                    <div className="text-sm mt-1 text-gray-600">{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
