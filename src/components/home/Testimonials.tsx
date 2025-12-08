'use client'

import React from 'react'
import { HiStar } from 'react-icons/hi'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Small Business Owner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'LoanHub made it incredibly easy to get funding for my business expansion. The process was smooth, and I received the funds within 48 hours. Highly recommend!',
    },
    {
      name: 'Michael Chen',
      role: 'Freelance Developer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'Best personal loan experience I\'ve ever had. Low interest rates, transparent terms, and excellent customer service. They truly care about their customers.',
    },
    {
      name: 'Emma Williams',
      role: 'Marketing Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      text: 'The credit card approval was instant! Great rewards program and no hidden fees. LoanHub has become my go-to for all financial needs.',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Customers Say</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied customers who have achieved their financial goals with LoanHub.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <HiStar key={i} className="text-yellow-400 text-xl" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <div className="text-center mb-8">
            <p className="text-gray-600 font-medium">Trusted & Certified By</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-center opacity-60">
            <div className="flex items-center justify-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-400">BBB A+</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-400">SSL Secured</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-400">FDIC Insured</div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-400">ISO Certified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials