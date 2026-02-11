import React from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Section from '../components/ui/Section'

const services = [
  {
    id: 'seo',
    title: 'SEO',
    description: 'Improve your search rankings and drive organic traffic with technical and content SEO.',
    features: ['Keyword research', 'On-page SEO', 'Technical audits', 'Link building'],
    tools: ['Google Search Console', 'Ahrefs', 'Screaming Frog']
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-driven campaigns across paid, social and content channels to grow conversions.',
    features: ['PPC campaigns', 'Social media ads', 'Email marketing', 'Analytics & reporting'],
    tools: ['Google Ads', 'Facebook Ads', 'Mailchimp']
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Custom responsive websites and web apps built with modern frameworks.',
    features: ['Responsive UI', 'Performance optimization', 'Accessibility', 'SEO-friendly'],
    tools: ['React', 'Node.js', 'Vite']
  },
  {
    id: 'app-dev',
    title: 'App Development',
    description: 'Cross-platform mobile and web applications designed for scale and maintainability.',
    features: ['API design', 'State management', 'CI/CD', 'App store deployment'],
    tools: ['React Native', 'Expo', 'Firebase']
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Solutions',
    description: 'End-to-end e-commerce websites and integrations for payments, shipping and catalog management.',
    features: ['Store setup', 'Payment integration', 'Inventory sync', 'Performance tuning'],
    tools: ['Shopify (headless)', 'Stripe', 'WooCommerce']
  },
  {
    id: 'design',
    title: 'Graphic Designing',
    description: 'Branding, UI/UX and marketing creatives that convert.',
    features: ['Brand identity', 'Marketing assets', 'UI mockups', 'Illustrations'],
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop']
  }
]

export default function Services() {
  return (
    <Section title="Our Services" subtitle="We offer a range of premium services tailored to grow your online presence and digital products.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(s => (
          <Card key={s.id} title={s.title} subtitle={s.description} footer={<div className="flex items-center justify-between"><Link to="/contact" className="text-blue-600">Request a Quote</Link><Link to="/services" className="text-sm text-gray-500">Learn more →</Link></div>}>
            <div className="mb-3">
              <h4 className="font-medium text-sm">Key Features</h4>
              <ul className="list-disc list-inside text-gray-600 mt-2">
                {s.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            <div className="flex gap-2 flex-wrap mt-3">
              {s.tools.map((t, i) => <Badge key={i}>{t}</Badge>)}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
