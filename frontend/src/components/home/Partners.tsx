'use client'

import React, { useEffect, useState } from 'react'
import { partnersAPI } from '@/lib/api'

export default function Partners() {
  const [partners, setPartners] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPartners = async () => {
      try {
        const partnersData = await partnersAPI.getAll()
        setPartners(partnersData)
      } catch (error) {
        console.error('Failed to load partners:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPartners()
  }, [])

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="text-xl text-gray-600">Loading partners...</div>
        </div>
      </section>
    )
  }

  if (partners.length === 0) {
    return null // Don't show the section if no partners
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Trusted Partners</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            We partner with leading financial institutions and organizations to bring you the best loan solutions.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {partners.map((partner, index) => (
            <div
              key={partner.id}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-up flex items-center justify-center min-h-[120px]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {partner.link ? (
                <a
                  href={partner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:opacity-90 transition-opacity"
                >
                  {partner.image_url ? (
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_URL}/${partner.image_url}`}
                      alt="Partner Logo"
                      className="max-w-24 max-h-12 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    <div className="text-gray-600 font-semibold text-sm text-center">
                      Partner #{partner.id}
                    </div>
                  )}
                </a>
              ) : (
                partner.image_url ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL}/${partner.image_url}`}
                    alt="Partner Logo"
                    className="max-w-24 max-h-12 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  />
                ) : (
                  <div className="text-gray-600 font-semibold text-sm text-center">
                    Partner #{partner.id}
                  </div>
                )
              )}
            </div>
          ))}
        </div>

        {/* Trust Message */}
        {/* <div className="mt-16 pt-16 border-t border-gray-200">
          <div className="text-center">
            <p className="text-gray-600 font-medium mb-4">Trusted by Industry Leaders</p>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Our partnerships ensure you get access to the most competitive rates and terms in the market.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  )
}