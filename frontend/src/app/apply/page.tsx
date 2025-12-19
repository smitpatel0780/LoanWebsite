// 'use client'

// import React from 'react'
// import Link from 'next/link'
// import { HiUser, HiBriefcase, HiCreditCard, HiArrowRight } from 'react-icons/hi'

// export default function ApplyPage() {
//   const loanTypes = [
//     {
//       icon: HiUser,
//       title: 'Personal Loan',
//       description: 'Quick personal loans for your immediate needs',
//       amount: '₹50,000 - ₹10,00,000',
//       interest: '8.5% - 12% APR',
//       tenure: 'Up to 7 years',
//       features: [
//         'Instant approval in 24 hours',
//         'Minimal documentation',
//         'Flexible repayment options',
//         'No collateral required',
//       ],
//       color: 'from-blue-500 to-blue-700',
//       bgColor: 'bg-blue-50',
//       link: '/personal-loans',
//     },
//     {
//       icon: HiBriefcase,
//       title: 'Business Loan',
//       description: 'Fuel your business growth with our business loans',
//       amount: '₹1,00,000 - ₹50,00,000',
//       interest: '9% - 14% APR',
//       tenure: 'Up to 10 years',
//       features: [
//         'Quick processing',
//         'Competitive interest rates',
//         'Working capital support',
//         'Dedicated relationship manager',
//       ],
//       color: 'from-green-500 to-green-700',
//       bgColor: 'bg-green-50',
//       link: '/business-loans',
//     },
//     {
//       icon: HiCreditCard,
//       title: 'Credit Card',
//       description: 'Premium credit cards with exclusive rewards',
//       amount: 'Up to ₹5,00,000 limit',
//       interest: '0% on purchase (3 months)',
//       tenure: 'Lifetime validity',
//       features: [
//         'Instant approval',
//         'Cashback & rewards',
//         'Zero joining fee options',
//         '24/7 concierge service',
//       ],
//       color: 'from-purple-500 to-purple-700',
//       bgColor: 'bg-purple-50',
//       link: '/credit-cards',
//     },
//   ]

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-br from-primary-50 to-white py-16">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
//               Apply for a <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Loan</span>
//             </h1>
//             <p className="text-lg sm:text-xl text-gray-600 mb-8">
//               Choose the loan type that best suits your needs and get started with your application in minutes.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Loan Type Selection */}
//       <section className="py-16">
//         <div className="container mx-auto px-4">
//           <div className="max-w-6xl mx-auto">
//             <h2 className="font-display text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-4">
//               Select Your Loan Type
//             </h2>
//             <p className="text-sm sm:text-base text-center text-gray-600 mb-8 sm:mb-12">
//               Click on any loan type to proceed with your application
//             </p>

//             <div className="grid md:grid-cols-3 gap-8">
//               {loanTypes.map((type, index) => {
//                 const Icon = type.icon
//                 return (
//                   <Link
//                     key={index}
//                     href={type.link}
//                     className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
//                   >
//                     {/* Card Header */}
//                     <div className={`${type.bgColor} p-8 relative overflow-hidden`}>
//                       <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-20 rounded-full -mr-16 -mt-16"></div>
//                       <div className="relative z-10">
//                         <div className={`w-16 h-16 bg-gradient-to-br ${type.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
//                           <Icon className="text-white text-3xl" />
//                         </div>
//                         <h3 className="font-display text-xl sm:text-2xl font-bold text-gray-900 mb-2">
//                           {type.title}
//                         </h3>
//                         <p className="text-gray-600 text-sm">
//                           {type.description}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Card Body */}
//                     <div className="p-8">
//                       <div className="space-y-3 mb-6">
//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-gray-600">Amount</span>
//                           <span className="font-semibold text-gray-900">{type.amount}</span>
//                         </div>
//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-gray-600">Interest Rate</span>
//                           <span className="font-semibold text-gray-900">{type.interest}</span>
//                         </div>
//                         <div className="flex justify-between items-center">
//                           <span className="text-sm text-gray-600">Tenure</span>
//                           <span className="font-semibold text-gray-900">{type.tenure}</span>
//                         </div>
//                       </div>

//                       <div className="border-t border-gray-200 pt-6 mb-6">
//                         <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
//                         <ul className="space-y-2">
//                           {type.features.map((feature, idx) => (
//                             <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
//                               <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                               </svg>
//                               <span>{feature}</span>
//                             </li>
//                           ))}
//                         </ul>
//                       </div>

//                       <div className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r ${type.color} text-white px-6 py-4 rounded-lg font-semibold group-hover:shadow-lg transition-all`}>
//                         Apply for {type.title}
//                         <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
//                       </div>
//                     </div>
//                   </Link>
//                 )
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Quick Application Steps */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto">
//             <h2 className="font-display text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8 sm:mb-12">
//               Application Process
//             </h2>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
//               <div className="text-center">
//                 <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <span className="text-primary-600 font-bold text-xl sm:text-2xl">1</span>
//                 </div>
//                 <h3 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">Choose Loan Type</h3>
//                 <p className="text-xs sm:text-sm text-gray-600">Select the loan that fits your needs</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <span className="text-primary-600 font-bold text-xl sm:text-2xl">2</span>
//                 </div>
//                 <h3 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">Fill Application</h3>
//                 <p className="text-xs sm:text-sm text-gray-600">Complete the online form</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <span className="text-primary-600 font-bold text-xl sm:text-2xl">3</span>
//                 </div>
//                 <h3 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">Get Approved</h3>
//                 <p className="text-xs sm:text-sm text-gray-600">Instant decision in 24 hours</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <span className="text-primary-600 font-bold text-xl sm:text-2xl">4</span>
//                 </div>
//                 <h3 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2">Receive Funds</h3>
//                 <p className="text-xs sm:text-sm text-gray-600">Get money in your account</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Need Help Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
//             <h2 className="font-display text-xl sm:text-2xl font-bold text-gray-900 mb-4">
//               Need Help Choosing?
//             </h2>
//             <p className="text-sm sm:text-base text-gray-600 mb-6">
//               Not sure which loan is right for you? Our expert team is here to help you make the best decision.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Link
//                 href="/contact"
//                 className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all w-full sm:w-auto"
//               >
//                 Contact Us
//               </Link>
//               <Link
//                 href="/loan-calculator"
//                 className="bg-white text-primary-700 px-6 sm:px-8 py-3 rounded-lg font-semibold border-2 border-primary-200 hover:bg-gray-50 transition-all w-full sm:w-auto"
//               >
//                 Calculate EMI
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }


'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import {
  HiArrowRight,
} from 'react-icons/hi'

import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { fetchLoanCategories } from '@/redux/slices/homeSlice'
import { getIcon } from '@/lib/iconMapping'

export default function ApplyPage() {
  const dispatch = useAppDispatch()

  const { loanCategories, loading } = useAppSelector((state) => state.home)

  useEffect(() => {
    dispatch(fetchLoanCategories())
  }, [dispatch])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Apply for a{' '}
            <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              Loan
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
            Choose the loan type that best suits your needs and apply in minutes.
          </p>
        </div>
      </section>

      {/* ================= LOAN TYPES ================= */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="font-display text-3xl font-bold text-center text-gray-900 mb-4">
            Select Your Loan Type
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Click on any loan type to proceed
          </p>

          {loading ? (
            <div className="text-center text-gray-600 text-lg">
              Loading loan options...
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {loanCategories.map((item, index) => {
                const Icon = getIcon(item.icon_name || 'HiUser')
                const color = item.color || 'from-blue-500 to-blue-700'
                const bgColor = item.bgColor || 'bg-blue-50'
                const link = item.link || '/personal-loans'

                return (
                  <Link
                    key={item.id || index}
                    href={link}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  >
                    {/* Header */}
                    <div className={`${bgColor} p-8 relative overflow-hidden`}>
                      <div className="absolute -top-16 -right-16 w-32 h-32 bg-white opacity-20 rounded-full"></div>
                      <div className="relative z-10">
                        <div
                          className={`w-16 h-16 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}
                        >
                          <Icon className="text-white text-3xl" />
                        </div>
                        <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-8">
                      <div className="space-y-3 mb-6">
                        <InfoRow label="Amount" value={item.amount} />
                        <InfoRow label="Interest Rate" value={item?.interest} />
                        <InfoRow label="Tenure" value={item?.tenure} />
                      </div>

                      {item.features?.length > 0 && (
                        <div className="border-t pt-6 mb-6">
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Key Features
                          </h4>
                          <ul className="space-y-2">
                            {item.features.map((f, i) => (
                              <li key={i} className="flex gap-2 text-sm text-gray-600">
                                <CheckIcon />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div
                        className={`flex items-center justify-center gap-2 bg-gradient-to-r ${color} text-white px-6 py-4 rounded-lg font-semibold`}
                      >
                        Apply Now
                        <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* ================= STEPS ================= */}
      <ApplicationSteps />

      {/* ================= HELP ================= */}
      <HelpSection />
    </div>
  )
}

/* ================= COMPONENTS ================= */

const InfoRow = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-600">{label}</span>
    <span className="font-semibold text-gray-900">{value || '-'}</span>
  </div>
)

const CheckIcon = () => (
  <svg
    className="w-5 h-5 text-green-500 flex-shrink-0"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
      clipRule="evenodd"
    />
  </svg>
)

/* ================= STATIC SECTIONS ================= */

const ApplicationSteps = () => (
  <section className="py-16 bg-white">
    <div className="container mx-auto px-4 max-w-4xl text-center">
      <h2 className="font-display text-3xl font-bold text-gray-900 mb-12">
        Application Process
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {['Choose Loan', 'Fill Form', 'Get Approved', 'Receive Funds'].map(
          (step, i) => (
            <div key={i}>
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 font-bold text-2xl">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-semibold">{step}</h3>
            </div>
          )
        )}
      </div>
    </div>
  </section>
)

const HelpSection = () => (
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <h2 className="font-display text-2xl font-bold mb-4">
          Need Help Choosing?
        </h2>
        <p className="text-gray-600 mb-6">
          Our experts will help you choose the right loan.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Contact Us
          </Link>
          <Link
            href="/loan-calculator"
            className="border-2 border-primary-200 px-8 py-3 rounded-lg font-semibold text-primary-700"
          >
            Calculate EMI
          </Link>
        </div>
      </div>
    </div>
  </section>
)
