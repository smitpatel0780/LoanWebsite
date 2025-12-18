'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { HiArrowRight } from 'react-icons/hi'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { fetchLoanCategories } from '@/redux/slices/homeSlice'
import { getIcon } from '@/lib/iconMapping'

const LoanCategories = () => {
  const dispatch = useAppDispatch()
  
  // Get data from Redux store
  const categories = useAppSelector((state) => state.home.loanCategories)
  const loading = useAppSelector((state) => state.home.loading)

  useEffect(() => {
    dispatch(fetchLoanCategories())
  }, [dispatch])

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="text-xl text-gray-600">Loading loan categories...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Loan Type</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Whether it's for personal needs, business growth, or everyday spending, we have the perfect financial solution for you.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const Icon = getIcon(category.icon_name || 'HiUser')
            const bgColor = category.bgColor || 'bg-blue-50'
            const color = category.color || 'from-blue-500 to-blue-700'
            const link = category.link || '/personal-loans'
            
            return (
              <div
                key={category.id || index}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Header */}
                <div className={`${bgColor} p-8 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative z-10">
                    <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="text-white text-3xl" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                      {category.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8">
                  <div className="mb-6">
                    <div className="text-xs sm:text-sm text-gray-500 mb-1">Loan Amount</div>
                    <div className={`text-xl sm:text-2xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                      {category.amount}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {category.features && category.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-600">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={link}
                    className={`group/btn w-full flex items-center justify-center gap-2 bg-gradient-to-r ${color} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all`}
                  >
                    Learn More
                    <HiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">
            Not sure which loan is right for you?
          </p>
          <Link
            href="/loan-calculator"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            Try Our Loan Calculator
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default LoanCategories