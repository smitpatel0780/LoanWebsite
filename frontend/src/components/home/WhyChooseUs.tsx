'use client'

import React, { useEffect, useState, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { fetchWhyChooseUs, fetchStats } from '@/redux/slices/homeSlice'
import { getIcon } from '@/lib/iconMapping'

// Animated stat component to avoid hooks in loops
function AnimatedStat({ 
  end, 
  suffix = '',
  prefix = '',
  decimals = 0,
  label 
}: { 
  end: number
  suffix?: string
  prefix?: string
  decimals?: number
  label: string
}) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    let startTimestamp: number | null = null
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)

      const easedProgress = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2

      setCount(end * easedProgress)

      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }

    window.requestAnimationFrame(step)
  }, [isVisible, end])

  const formattedCount = `${prefix}${count.toFixed(decimals)}${suffix}`

  return (
    <div ref={ref} className="space-y-1 sm:space-y-2">
      <div className="text-2xl sm:text-3xl lg:text-5xl font-bold">{formattedCount}</div>
      <div className="text-xs sm:text-sm text-primary-100">{label}</div>
    </div>
  )
}

const WhyChooseUs = () => {
  const dispatch = useAppDispatch()
  
  // Get data from Redux store
  const features = useAppSelector((state) => state.home.whyChooseUsFeatures)
  const stats = useAppSelector((state) => state.home.stats)
  const loading = useAppSelector((state) => state.home.loading)


  useEffect(() => {
    dispatch(fetchWhyChooseUs())
    dispatch(fetchStats())
  }, [dispatch])

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="text-xl text-gray-600">Loading...</div>
        </div>
      </section>
    )
  }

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
            const Icon = getIcon(feature.icon_name || 'HiShieldCheck')
            const bgColor = feature.bgColor || 'bg-blue-100'
            const color = feature.color || 'text-blue-600'
            
            return (
              <div
                key={feature.id || index}
                className="group p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 ${bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`text-3xl ${color}`} />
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
        {stats.length > 0 && (
          <div className="mt-20 bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
              {stats.map((stat, index) => (
                <AnimatedStat
                  key={stat.id || index}
                  end={stat.end}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  decimals={stat.decimals}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default WhyChooseUs
