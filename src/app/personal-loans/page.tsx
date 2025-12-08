import React from 'react'
import Link from 'next/link'
import { HiCheckCircle, HiCalculator, HiDocumentText } from 'react-icons/hi'

export const metadata = {
  title: 'Personal Loans | LoanHub',
  description: 'Get personal loans up to $100,000 with competitive rates starting from 8.5% APR',
}

export default function PersonalLoansPage() {
  const features = [
    'Loan amounts from $5,000 to $100,000',
    'Interest rates starting from 8.5% APR',
    'Flexible repayment terms up to 7 years',
    'Quick approval in 24 hours',
    'No prepayment penalties',
    'Minimal documentation required',
  ]

  const loanTypes = [
    {
      title: 'Debt Consolidation',
      description: 'Combine multiple debts into one easy payment',
      rate: '8.5% APR',
    },
    {
      title: 'Home Improvement',
      description: 'Finance your home renovation projects',
      rate: '9.0% APR',
    },
    {
      title: 'Medical Expenses',
      description: 'Cover unexpected medical costs',
      rate: '8.8% APR',
    },
    {
      title: 'Wedding Loans',
      description: 'Make your special day memorable',
      rate: '9.5% APR',
    },
    {
      title: 'Vacation Loans',
      description: 'Fund your dream vacation',
      rate: '10.0% APR',
    },
    {
      title: 'Emergency Funds',
      description: 'Quick access to emergency cash',
      rate: '9.2% APR',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Personal Loans Made <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Simple</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Borrow $5,000 to $100,000 with rates starting from 8.5% APR. Fast approval and flexible terms designed for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all">
                Apply Now
              </Link>
              <Link href="/loan-calculator" className="bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold border-2 border-primary-200 hover:bg-gray-50 transition-all">
                Calculate Loan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our Personal Loans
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
            Types of Personal Loans
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Whatever your financial need, we have a personal loan solution for you.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loanTypes.map((type, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                  {type.title}
                </h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <div className="text-primary-600 font-semibold">Starting from {type.rate}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
            How to Apply
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiDocumentText className="text-primary-600 text-3xl" />
              </div>
              <h3 className="font-semibold text-xl mb-2">1. Fill Application</h3>
              <p className="text-gray-600">Complete our simple online form in 5 minutes</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiCheckCircle className="text-primary-600 text-3xl" />
              </div>
              <h3 className="font-semibold text-xl mb-2">2. Get Approved</h3>
              <p className="text-gray-600">Receive instant decision within 24 hours</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiCalculator className="text-primary-600 text-3xl" />
              </div>
              <h3 className="font-semibold text-xl mb-2">3. Receive Funds</h3>
              <p className="text-gray-600">Get money in your account within 48 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-6">
            Ready to Get Your Personal Loan?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Apply now and get approved in as little as 24 hours with competitive rates.
          </p>
          <Link href="/apply" className="inline-block bg-white text-primary-700 px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-xl">
            Start Application
          </Link>
        </div>
      </section>
    </div>
  )
}