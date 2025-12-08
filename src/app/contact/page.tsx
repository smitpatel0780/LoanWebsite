import React from 'react'
import { HiPhone, HiMail, HiLocationMarker, HiClock } from 'react-icons/hi'

export const metadata = {
  title: 'Contact Us | PaisaGuru Finance Capital',
  description: 'Get in touch with PaisaGuru Finance Capital. We\'re here to help with all your loan and financial needs.',
}

export default function ContactPage() {
  const contactInfo = [
    {
      icon: HiPhone,
      title: 'Phone',
      details: ['1800-PAISA-GURU (Toll Free)', '+91 80 4123 4567'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: HiMail,
      title: 'Email',
      details: ['support@paisaguru.in', 'info@paisaguru.in'],
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: HiLocationMarker,
      title: 'Head Office',
      details: ['123 Finance Tower, MG Road', 'Bangalore, Karnataka 560001'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: HiClock,
      title: 'Working Hours',
      details: ['Mon - Sat: 9:00 AM - 6:00 PM', 'Sunday: Closed'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ]

  const branches = [
    {
      city: 'Bangalore',
      address: '123 Finance Tower, MG Road, Bangalore - 560001',
      phone: '+91 80 4123 4567',
    },
    {
      city: 'Mumbai',
      address: '456 Business Center, Andheri East, Mumbai - 400069',
      phone: '+91 22 6789 1234',
    },
    {
      city: 'Delhi',
      address: '789 Capital Plaza, Connaught Place, New Delhi - 110001',
      phone: '+91 11 5678 9012',
    },
    {
      city: 'Chennai',
      address: '321 Tech Park, Anna Salai, Chennai - 600002',
      phone: '+91 44 3456 7890',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Get in <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Have questions? We're here to help! Reach out to us and our team will get back to you shortly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <div key={index} className="text-center p-8 bg-gray-50 rounded-2xl hover:shadow-lg transition-all">
                  <div className={`w-16 h-16 ${info.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`${info.color} text-3xl`} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm mb-1">{detail}</p>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="How can we help you?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us more about your inquiry..."
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-4 rounded-lg font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Branches */}
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
                Our Branches
              </h2>
              <div className="space-y-6">
                {branches.map((branch, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                    <h3 className="font-display text-xl font-bold text-primary-600 mb-2">
                      {branch.city}
                    </h3>
                    <div className="space-y-2 text-gray-600">
                      <p className="flex items-start gap-2">
                        <HiLocationMarker className="text-gray-400 mt-1 flex-shrink-0" />
                        <span className="text-sm">{branch.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <HiPhone className="text-gray-400 flex-shrink-0" />
                        <span className="text-sm">{branch.phone}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  What are your working hours?
                </h3>
                <p className="text-gray-600">
                  We are open Monday to Saturday from 9:00 AM to 6:00 PM. We are closed on Sundays and national holidays.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  How quickly will I get a response?
                </h3>
                <p className="text-gray-600">
                  We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call our toll-free number.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Can I visit your office directly?
                </h3>
                <p className="text-gray-600">
                  Yes! You can visit any of our branches during working hours. We recommend calling ahead to schedule an appointment for faster service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}