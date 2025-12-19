import React from 'react'
import Link from 'next/link'
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi'
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    // { href: '/careers', label: 'Careers' },
    // { href: '/blog', label: 'Blog' },
  ]

  const loanProducts = [
    { href: '/personal-loans', label: 'Personal Loans' },
    { href: '/business-loans', label: 'Business Loans' },
    { href: '/credit-cards', label: 'Credit Cards' },
    { href: '/loan-calculator', label: 'Loan Calculator' },
  ]

  const support = [
    // { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact Us' },
    // { href: '/customer-support', label: 'Customer Support' },
    // { href: '/branch-locator', label: 'Branch Locator' },
  ]

  const legal = [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-conditions', label: 'Terms & Conditions' },
    { href: '/disclaimer', label: 'Disclaimer' },
    { href: '/sitemap', label: 'Sitemap' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">PG</span>
              </div>
              <div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-white">PaisaGuru Finance</h2>
                <p className="text-xs text-gray-400">Capital Solutions</p>
              </div>
            </div>
            <p className="text-sm mb-4 text-gray-400">
              Your trusted financial partner providing comprehensive loan solutions including personal loans, business loans, and credit cards with competitive rates and exceptional service across India.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              {/* <div className="flex items-start gap-2">
                <HiLocationMarker className="text-primary-400 mt-1 flex-shrink-0" />
                <span>123 Finance Tower, MG Road<br/>Bangalore, Karnataka 560001</span>
              </div> */}
              {/* <div className="flex items-center gap-2">
                <HiPhone className="text-primary-400" />
                <span>1800-PAISA-GURU</span>
              </div> */}
              <div className="flex items-center gap-2">
                <HiMail className="text-primary-400" />
                <span>financecapitalsuppo@gmail.com</span>
              </div>
            </div>

            {/* Social Media */}
            {/* <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <FaFacebook className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <FaTwitter className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <FaLinkedin className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <FaInstagram className="text-white" />
              </a>
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base sm:text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Loan Products */}
          <div>
            <h3 className="text-white font-semibold text-base sm:text-lg mb-4">Our Products</h3>
            <ul className="space-y-2 text-sm">
              {loanProducts.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="text-white font-semibold text-base sm:text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm mb-6">
              {support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* <h3 className="text-white font-semibold text-base sm:text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              {legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul> */}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-400">
            <p className="text-center md:text-left">© {currentYear} PaisaGuru Finance Capital. All rights reserved.</p>
            <p className="text-xs text-center md:text-right">
              Registered NBFC | Licensed and regulated by RBI (Reserve Bank of India)
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer