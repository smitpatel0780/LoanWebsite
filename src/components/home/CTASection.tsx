'use client'

import React from 'react'
import Link from 'next/link'
import { HiArrowRight } from 'react-icons/hi'
import { useCountAnimation } from '@/hooks/useCountAnimation'

const CTASection = () => {
  const appTime = useCountAnimation({ end: 5, suffix: ' min' })
  const fundTransfer = useCountAnimation({ end: 48, suffix: 'h', prefix: '24-' })
  const apr = useCountAnimation({ end: 8.5, decimals: 1, suffix: '%' })
  const secureProcess = useCountAnimation({ end: 100, suffix: '%' })

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 animate-fade-in">
            Ready to Get Started?
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-primary-100 mb-10 leading-relaxed animate-slide-up">
            Join thousands of satisfied customers and take the first step towards achieving your financial goals today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Link
              href="/apply"
              className="group bg-white text-primary-700 px-8 sm:px-10 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Apply for a Loan
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="px-8 sm:px-10 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg border-2 border-white text-white hover:bg-white hover:text-primary-700 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Talk to an Expert
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-12 border-t border-primary-500">
            <div className="animate-fade-in" style={{ animationDelay: '300ms' }} ref={appTime.ref}>
              <div className="text-2xl sm:text-3xl font-bold mb-1">{appTime.count}</div>
              <div className="text-xs sm:text-sm text-primary-200">Application Time</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '400ms' }} ref={fundTransfer.ref}>
              <div className="text-2xl sm:text-3xl font-bold mb-1">{fundTransfer.count}</div>
              <div className="text-xs sm:text-sm text-primary-200">Fund Transfer</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '500ms' }} ref={apr.ref}>
              <div className="text-2xl sm:text-3xl font-bold mb-1">{apr.count}</div>
              <div className="text-xs sm:text-sm text-primary-200">Starting APR</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '600ms' }} ref={secureProcess.ref}>
              <div className="text-2xl sm:text-3xl font-bold mb-1">{secureProcess.count}</div>
              <div className="text-xs sm:text-sm text-primary-200">Secure Process</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection