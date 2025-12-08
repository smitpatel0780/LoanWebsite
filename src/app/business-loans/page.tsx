import React from 'react'
import Link from 'next/link'
import { HiCheckCircle, HiBriefcase, HiTrendingUp } from 'react-icons/hi'

export const metadata = {
  title: 'Business Loans | LoanHub',
  description: 'Grow your business with loans up to $500,000. Competitive rates and flexible terms.',
}

export default function BusinessLoansPage() {
  const features = [
    'Loan amounts from $10,000 to $500,000',
    'Competitive interest rates',
    'Flexible repayment terms',
    'Quick approval process',
    'Dedicated business advisors',
    'No collateral required for qualified applicants',
  ]

  const loanTypes = [
    {
      title: 'Working Capital Loans',
      description: 'Finance day-to-day business operations',
      amount: '$10K - $250K',
      icon: HiBriefcase,
    },
    {
      title: 'Equipment Financing',
      description: 'Purchase or upgrade business equipment',
      amount: '$5K - $500K',
      icon: HiTrendingUp,
    },
    {
      title: 'Commercial Real Estate',
      description: 'Finance commercial property purchases',
      amount: '$50K - $500K',
      icon: HiBriefcase,
    },
    {
      title: 'Business Expansion',
      description: 'Fund your growth and expansion plans',
      amount: '$25K - $500K',
      icon: HiTrendingUp,
    },
    {
      title: 'Inventory Financing',
      description: 'Stock up on inventory for peak seasons',
      amount: '$10K - $300K',
      icon: HiBriefcase,
    },
    {
      title: 'Franchise Financing',
      description: 'Start or expand your franchise',
      amount: '$50K - $500K',
      icon: HiTrendingUp,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Fuel Your Business <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Growth</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Access business loans from $10,000 to $500,000 with competitive rates and flexible terms designed for your business success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all">
                Apply Now
              </Link>
              <Link href="/contact" className="bg-white text-green-700 px-8 py-4 rounded-lg font-semibold border-2 border-green-200 hover:bg-gray-50 transition-all">
                Talk to Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our Business Loans
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-4">
            Types of Business Loans
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We offer various business loan solutions tailored to your specific needs.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loanTypes.map((type, index) => {
              const Icon = type.icon
              return (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="text-green-600 text-2xl" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                    {type.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <div className="text-green-600 font-semibold">Amount: {type.amount}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
              Eligibility Requirements
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-6 bg-gray-50 rounded-lg">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Business Age</h3>
                  <p className="text-gray-600">Minimum 1 year in operation</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-6 bg-gray-50 rounded-lg">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Annual Revenue</h3>
                  <p className="text-gray-600">Minimum $100,000 in annual revenue</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-6 bg-gray-50 rounded-lg">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Credit Score</h3>
                  <p className="text-gray-600">Business credit score of 600+ preferred</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Get the financing you need to take your business to the next level.
          </p>
          <Link href="/apply" className="inline-block bg-white text-green-700 px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-xl">
            Start Application
          </Link>
        </div>
      </section>
    </div>
  )
}