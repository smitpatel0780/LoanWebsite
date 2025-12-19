import React from 'react'
import Link from 'next/link'
import HeroSection from '@/components/home/HeroSection'
import LoanCategories from '@/components/home/LoanCategories'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import HowItWorks from '@/components/home/HowItWorks'
import Testimonials from '@/components/home/Testimonials'
import Partners from '@/components/home/Partners'
import CTASection from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <LoanCategories />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <Partners />
      <CTASection />
    </>
  )
}