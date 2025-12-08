import React from 'react'
import Link from 'next/link'
import { HiCheckCircle, HiUsers, HiAcademicCap, HiTrendingUp } from 'react-icons/hi'

export const metadata = {
  title: 'About Us | PaisaGuru Finance Capital',
  description: 'Learn about PaisaGuru Finance Capital - Your trusted financial partner serving India with excellence.',
}

export default function AboutPage() {
  const values = [
    {
      icon: HiCheckCircle,
      title: 'Trust & Transparency',
      description: 'We believe in complete transparency with no hidden charges or fees.',
    },
    {
      icon: HiUsers,
      title: 'Customer First',
      description: 'Your financial goals are our priority. We provide personalized solutions.',
    },
    {
      icon: HiAcademicCap,
      title: 'Expert Guidance',
      description: 'Our team of financial experts guides you through every step.',
    },
    {
      icon: HiTrendingUp,
      title: 'Growth Focused',
      description: 'We help you grow financially with smart loan solutions.',
    },
  ]

  const team = [
    {
      name: 'Rajesh Kumar',
      position: 'CEO & Founder',
      description: '15+ years experience in financial services',
    },
    {
      name: 'Priya Sharma',
      position: 'Head of Operations',
      description: 'Expert in loan processing and customer service',
    },
    {
      name: 'Amit Patel',
      position: 'Chief Financial Officer',
      description: 'Specialized in risk management and compliance',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              About <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">PaisaGuru Finance</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Empowering Indians with accessible and affordable financial solutions since 2010. We're committed to making your financial dreams a reality.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 2010, PaisaGuru Finance Capital started with a simple mission: to make quality financial services accessible to every Indian. What began as a small office in Bangalore has grown into a nationwide network serving over 100,000 satisfied customers.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We recognized that traditional lending institutions often made the loan process complicated and time-consuming. Our founders set out to change that by leveraging technology and customer-centric processes to make borrowing simple, transparent, and fast.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we're proud to be one of India's fastest-growing financial service providers, offering personal loans, business loans, and credit cards with competitive rates and unmatched customer service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="text-primary-600 text-2xl" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">₹2,500Cr+</div>
              <div className="text-primary-100">Loans Disbursed</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100K+</div>
              <div className="text-primary-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">4.9/5</div>
              <div className="text-primary-100">Customer Rating</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-primary-100">Cities Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
            Our Leadership Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary-600">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-semibold mb-2">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-6 text-gray-900">
            Ready to Start Your Financial Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust PaisaGuru Finance Capital for their financial needs.
          </p>
          <Link href="/apply" className="inline-block bg-gradient-to-r from-primary-600 to-primary-700 text-white px-10 py-4 rounded-lg font-semibold hover:shadow-lg transition-all">
            Apply Now
          </Link>
        </div>
      </section>
    </div>
  )
}