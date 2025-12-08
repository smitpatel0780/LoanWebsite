import React from 'react'
import Link from 'next/link'
import { HiCheckCircle, HiCreditCard, HiStar } from 'react-icons/hi'

export const metadata = {
  title: 'Credit Cards | LoanHub',
  description: 'Premium credit cards with cashback, rewards, and travel benefits. Apply now!',
}

export default function CreditCardsPage() {
  const cards = [
    {
      name: 'Platinum Rewards Card',
      type: 'Premium',
      cashback: '5%',
      annualFee: '$0',
      benefits: [
        '5% cashback on dining and entertainment',
        '3% on groceries and gas',
        '1% on all other purchases',
        'No foreign transaction fees',
        'Travel insurance included',
        '$500 welcome bonus',
      ],
      color: 'from-purple-600 to-purple-800',
    },
    {
      name: 'Travel Elite Card',
      type: 'Travel',
      cashback: '3X Points',
      annualFee: '$95',
      benefits: [
        '3X points on travel and dining',
        '2X points on all purchases',
        'Airport lounge access',
        'Travel insurance coverage',
        'No foreign transaction fees',
        '50,000 bonus points',
      ],
      color: 'from-blue-600 to-blue-800',
    },
    {
      name: 'Cash Back Plus',
      type: 'Cashback',
      cashback: '3%',
      annualFee: '$0',
      benefits: [
        '3% cashback on all purchases',
        'No rotating categories',
        'Redeem anytime',
        '$200 welcome bonus',
        'No annual fee',
        'Free credit score monitoring',
      ],
      color: 'from-green-600 to-green-800',
    },
  ]

  const features = [
    'Zero liability protection',
    'Fraud monitoring 24/7',
    'Mobile banking app',
    'Contactless payment',
    'Extended warranty protection',
    'Purchase protection insurance',
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Premium <span className="bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">Credit Cards</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Enjoy exclusive rewards, cashback, and benefits designed for your lifestyle. Choose from our premium selection of credit cards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all">
                Apply Now
              </Link>
              <Link href="/contact" className="bg-white text-purple-700 px-8 py-4 rounded-lg font-semibold border-2 border-purple-200 hover:bg-gray-50 transition-all">
                Compare Cards
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Credit Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-4">
            Our Credit Card Collection
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Choose the card that fits your spending habits and lifestyle.
          </p>
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {cards.map((card, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2">
                {/* Card Header */}
                <div className={`bg-gradient-to-br ${card.color} p-8 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <HiCreditCard className="text-3xl" />
                      <span className="text-sm font-medium opacity-90">{card.type}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold mb-2">{card.name}</h3>
                    <div className="flex items-center gap-4 mt-6">
                      <div>
                        <div className="text-sm opacity-90">Cashback/Rewards</div>
                        <div className="text-2xl font-bold">{card.cashback}</div>
                      </div>
                      <div className="h-12 w-px bg-white opacity-30"></div>
                      <div>
                        <div className="text-sm opacity-90">Annual Fee</div>
                        <div className="text-2xl font-bold">{card.annualFee}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Benefits */}
                <div className="p-8">
                  <h4 className="font-semibold text-lg mb-4">Benefits Include:</h4>
                  <ul className="space-y-3 mb-8">
                    {card.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-600">
                        <HiCheckCircle className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/apply"
                    className={`w-full block text-center bg-gradient-to-r ${card.color} text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all`}
                  >
                    Apply for This Card
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
            Security & Protection
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <HiCheckCircle className="text-purple-500 text-2xl flex-shrink-0 mt-1" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl font-bold text-center text-gray-900 mb-12">
            How to Apply
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-2xl">1</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Choose Your Card</h3>
              <p className="text-gray-600">Select the card that best fits your lifestyle</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-2xl">2</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Apply Online</h3>
              <p className="text-gray-600">Fill out a quick application in minutes</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-2xl">3</span>
              </div>
              <h3 className="font-semibold text-xl mb-2">Start Using</h3>
              <p className="text-gray-600">Receive your card and start earning rewards</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold mb-6">
            Ready for a Premium Credit Card?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Apply today and start earning rewards on every purchase.
          </p>
          <Link href="/apply" className="inline-block bg-white text-purple-700 px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-xl">
            Apply for Credit Card
          </Link>
        </div>
      </section>
    </div>
  )
}