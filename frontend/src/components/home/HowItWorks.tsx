'use client'

import React from 'react'
import { HiDocumentText, HiCheckCircle, HiCash, HiChartBar } from 'react-icons/hi'

const HowItWorks = () => {
  const steps = [
    {
      icon: HiDocumentText,
      title: 'Apply Online',
      description: 'Fill out a simple application form in just 5 minutes',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: HiCheckCircle,
      title: 'Get Approved',
      description: 'Receive instant approval decision powered by AI',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: HiCash,
      title: 'Receive Funds',
      description: 'Get money directly in your account within 24-48 hours',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: HiChartBar,
      title: 'Start Building',
      description: 'Use funds to achieve your financial goals',
      color: 'from-orange-500 to-orange-600',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How It <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Get your loan in 4 simple steps. Our streamlined process makes it quick and easy to access the funds you need.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Hidden on mobile */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-primary-300 to-primary-200 -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={index}
                  className="relative animate-slide-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Step Card */}
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    {/* Step Number */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        {index + 1}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6 mx-auto mt-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="text-white text-3xl" />
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            Start Your Application
          </button>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks