import React from 'react'
import Card from '../components/ui/Card'
import Section from '../components/ui/Section'

const trainees = [
  { id: 1, name: 'Rana Ali', role: 'SEO Trainee', intro: 'Learning on-page and link building techniques.', skills: ['Keyword research'], portfolio: [{ name: 'Local SEO Demo', category: 'SEO', desc: 'Local listing optimization.' }] },
  { id: 2, name: 'Omar Rehman', role: 'Web Dev Intern', intro: 'Building small React projects.', skills: ['HTML', 'CSS', 'React'], portfolio: [{ name: 'Portfolio Site', category: 'Web', desc: 'Personal portfolio built with React.' }] },
]

export default function Beginners() {
  return (
    <Section title="Beginners & Trainees" subtitle="Showcasing learners progressing through our academy and contributing real projects.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trainees.map(t => (
          <Card key={t.id} title={t.name} subtitle={t.role}>
            <p className="text-gray-600">{t.intro}</p>
            <div className="mt-3">
              <h4 className="font-medium text-sm">Skills in progress</h4>
              <p className="text-sm text-gray-500">{t.skills.join(', ')}</p>
            </div>
            <div className="mt-4">
              <h4 className="font-medium">Portfolio</h4>
              <div className="mt-2 space-y-2">
                {t.portfolio.map((p, i) => (
                  <div key={i} className="p-3 border rounded">
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.category}</div>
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
