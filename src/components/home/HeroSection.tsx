'use client'

import React from 'react'
import Link from 'next/link'
import { HiArrowRight, HiCheckCircle } from 'react-icons/hi'
import { useCountAnimation } from '@/hooks/useCountAnimation'

const HeroSection = () => {
  const loansDisbursed = useCountAnimation({ end: 2500, suffix: 'Cr+', prefix: '₹' })
  const happyCustomers = useCountAnimation({ end: 100, suffix: 'K+' })
  const rating = useCountAnimation({ end: 4.9, decimals: 1 })

  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-40 w-72 h-72 bg-accent-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold">
                🎉 Trusted by 100,000+ customers
              </span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Your Financial Dreams,{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                Our Mission
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Get instant approval on personal loans, business loans, and credit cards with competitive rates starting from 8.5% APR. Serving India with trust and excellence.
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Instant Approval</h3>
                  <p className="text-sm text-gray-600">Get approved in minutes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Low Interest Rates</h3>
                  <p className="text-sm text-gray-600">Starting from 8.5% APR</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Flexible Terms</h3>
                  <p className="text-sm text-gray-600">Up to 7 years repayment</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <HiCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">No Hidden Fees</h3>
                  <p className="text-sm text-gray-600">100% transparent pricing</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/apply"
                className="group bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-lg font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Apply Now
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/loan-calculator"
                className="bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all border-2 border-primary-200 flex items-center justify-center gap-2"
              >
                Calculate Loan
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 sm:flex sm:items-center sm:gap-8 pt-8 border-t border-gray-200">
              <div className="text-center sm:text-left" ref={loansDisbursed.ref}>
                <div className="text-2xl sm:text-3xl font-bold text-primary-700">{loansDisbursed.count}</div>
                <div className="text-xs sm:text-sm text-gray-600">Loans Disbursed</div>
              </div>
              <div className="hidden sm:block h-12 w-px bg-gray-300"></div>
              <div className="text-center sm:text-left" ref={happyCustomers.ref}>
                <div className="text-2xl sm:text-3xl font-bold text-primary-700">{happyCustomers.count}</div>
                <div className="text-xs sm:text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="hidden sm:block h-12 w-px bg-gray-300"></div>
              <div className="text-center sm:text-left" ref={rating.ref}>
                <div className="text-2xl sm:text-3xl font-bold text-primary-700">{rating.count}/5</div>
                <div className="text-xs sm:text-sm text-gray-600">Customer Rating</div>
              </div>
            </div>
          </div>

          {/* Right Column - Image/Illustration */}
          <div className="relative lg:block hidden animate-slide-up">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 relative z-10">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                      Quick Loan Application
                    </h3>
                    <p className="text-gray-600">Fill out in less than 5 minutes</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-primary-50 to-primary-100 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Loan Amount</span>
                        <span className="font-bold text-primary-700">₹5,00,000</span>
                      </div>
                      <div className="h-2 bg-white rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"></div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-accent-50 to-accent-100 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Interest Rate</span>
                        <span className="font-bold text-accent-700">8.5% APR</span>
                      </div>
                      <div className="h-2 bg-white rounded-full overflow-hidden">
                        <div className="h-full w-1/4 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full"></div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Monthly Payment</span>
                        <span className="font-bold text-green-700">₹16,500</span>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">36 months tenure</div>
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3 rounded-lg font-semibold hover:from-primary-700 hover:to-primary-800 transition-all">
                    Get Started
                  </button>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <HiCheckCircle className="text-green-600 text-2xl" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Approved!</div>
                    <div className="text-xs text-gray-600">2 min ago</div>
                  </div>
                </div>
              </div>

              {/* <div className="absolute -bottom-4 -left-6 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl shadow-xl p-4 text-white">
                <div className="text-sm font-medium mb-1">Active Loans</div>
                <div className="text-3xl font-bold">2,547</div>
                <div className="text-xs opacity-90">+12% this month</div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection