'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { HiCheckCircle, HiX } from 'react-icons/hi'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { fetchAllBusinessLoanData } from '@/redux/slices/businessLoansSlice'
import { getIcon } from '@/lib/iconMapping'

export default function BusinessLoansPage() {
  const dispatch = useAppDispatch()
  const [selectedLoan, setSelectedLoan] = useState<number | null>(null)

  // Get data from Redux store
  const loanTypes = useAppSelector((state) => state.businessLoans.loans)
  const features = useAppSelector((state) => state.businessLoans.features)
  const loading = useAppSelector((state) => state.businessLoans.loading)

  useEffect(() => {
    dispatch(fetchAllBusinessLoanData())
  }, [dispatch])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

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
              Access business loans from ₹1,00,000 to ₹50,00,000 with competitive rates and flexible terms designed for your business success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* <Link href="/apply" className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all">
                Apply Now
              </Link> */}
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
  const Icon = getIcon(type.icon_name || 'HiBriefcase')

  return (
    <div
      key={type.id || index}
      className="relative bg-white p-8 pt-16 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
    >
      {/* FLOATING CENTER IMAGE */}
      {type.image_url && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-white shadow-lg border-2 border-green-200 flex items-center justify-center">
            <img
              src={`${process.env.NEXT_PUBLIC_API_URL}/${type.image_url}`}
              alt={type.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* CONTENT */}
      <h3 className="font-display text-xl font-bold text-gray-900 mb-3 text-center">
        {type.title}
      </h3>

      <p className="text-gray-600 mb-4 text-center">
        {type.description}
      </p>

      <div className="text-green-600 font-semibold mb-6 text-center">
        Amount: {type.amount}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-3">
        {type.link && (
          <a
            href={type.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg font-semibold text-center hover:shadow-lg transition-all text-sm"
          >
            Apply Now
          </a>
        )}

        <button
          onClick={() => setSelectedLoan(index)}
          className="flex-1 bg-white text-green-700 px-4 py-2 rounded-lg font-semibold text-center border-2 border-green-200 hover:bg-gray-50 transition-all text-sm"
        >
          Read More
        </button>
      </div>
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
                  <p className="text-gray-600">Minimum ₹10,00,000 in annual revenue</p>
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

      {/* Modal Popup */}
      {selectedLoan !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedLoan(null)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
              <h2 className="font-display text-2xl font-bold text-gray-900">
                {loanTypes[selectedLoan].title}
              </h2>
              <button
                onClick={() => setSelectedLoan(null)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <HiX className="text-2xl text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Amount & Interest Rate */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Loan Amount</div>
                  <div className="text-2xl font-bold text-green-600">
                    {loanTypes[selectedLoan].amount}
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Interest Rate</div>
                  <div className="text-2xl font-bold text-green-600">
                    {loanTypes[selectedLoan].rate}
                  </div>
                </div>
              </div>

              {/* Detailed Description */}
              {loanTypes[selectedLoan].detailedDescription && (
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-3">About This Loan</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {loanTypes[selectedLoan].detailedDescription}
                  </p>
                </div>
              )}

              {/* Benefits */}
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-3">Key Benefits</h3>
                <ul className="space-y-2">
                  {loanTypes[selectedLoan].benefits && loanTypes[selectedLoan].benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <HiCheckCircle className="text-green-500 text-xl flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-3">Eligibility Criteria</h3>
                <ul className="space-y-2">
                  {loanTypes[selectedLoan].eligibility && loanTypes[selectedLoan].eligibility.map((criteria, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <HiCheckCircle className="text-blue-500 text-xl flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                {loanTypes[selectedLoan].link && (
                  <a
                    href={loanTypes[selectedLoan].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold text-center hover:shadow-lg transition-all"
                  >
                    Apply for This Loan
                  </a>
                )}
                <Link
                  href="/loan-calculator"
                  className="flex-1 bg-white text-green-700 px-6 py-3 rounded-lg font-semibold text-center border-2 border-green-200 hover:bg-gray-50 transition-all"
                >
                  Calculate EMI
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}