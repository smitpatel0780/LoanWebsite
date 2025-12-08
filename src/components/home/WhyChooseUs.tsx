'use client'

import React from 'react'
import { HiShieldCheck, HiClock, HiUserGroup, HiLightningBolt, HiSupport } from 'react-icons/hi'
import { HiCurrencyRupee } from 'react-icons/hi2'
import { useCountAnimation } from '@/hooks/useCountAnimation'

const WhyChooseUs = () => {
  const loansDisbursed = useCountAnimation({ end: 2500, suffix: 'Cr+', prefix: '₹' })
  const happyCustomers = useCountAnimation({ end: 100, suffix: 'K+' })
  const rating = useCountAnimation({ end: 4.9, decimals: 1 })

  const features = [
    {
      icon: HiShieldCheck,
      title: 'Secure & Trustworthy',
      description: 'Bank-level security with 256-bit encryption to protect your data',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: HiClock,
      title: 'Quick Processing',
      description: 'Get approved in minutes and receive funds within 24-48 hours',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: HiCurrencyRupee,
      title: 'Competitive Rates',
      description: 'Enjoy the lowest interest rates in the market starting from 8.5% APR',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: HiUserGroup,
      title: 'Expert Guidance',
      description: 'Personalized support from our team of financial experts',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      icon: HiLightningBolt,
      title: 'Instant Decisions',
      description: 'AI-powered approval system for instant loan decisions',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      icon: HiSupport,
      title: '24/7 Support',
      description: 'Round-the-clock customer support available whenever you need',
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">PaisaGuru</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing the best loan experience with transparent processes, competitive rates, and exceptional service.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`text-3xl ${feature.color}`} />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div className="space-y-1 sm:space-y-2" ref={loansDisbursed.ref}>
              <div className="text-2xl sm:text-3xl lg:text-5xl font-bold">{loansDisbursed.count}</div>
              <div className="text-xs sm:text-sm text-primary-100">Loans Disbursed</div>
            </div>
            <div className="space-y-1 sm:space-y-2" ref={happyCustomers.ref}>
              <div className="text-2xl sm:text-3xl lg:text-5xl font-bold">{happyCustomers.count}</div>
              <div className="text-xs sm:text-sm text-primary-100">Happy Customers</div>
            </div>
            <div className="space-y-1 sm:space-y-2" ref={rating.ref}>
              <div className="text-2xl sm:text-3xl lg:text-5xl font-bold">{rating.count}/5</div>
              <div className="text-xs sm:text-sm text-primary-100">Customer Rating</div>
            </div>
            <div className="space-y-1 sm:space-y-2">
              <div className="text-2xl sm:text-3xl lg:text-5xl font-bold">24/7</div>
              <div className="text-xs sm:text-sm text-primary-100">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs