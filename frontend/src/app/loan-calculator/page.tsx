'use client'

import React, { useState, useEffect } from 'react'
import { HiCalculator, HiCurrencyRupee } from 'react-icons/hi'

export default function LoanCalculatorPage() {
  const [loanAmount, setLoanAmount] = useState(500000)
  const [interestRate, setInterestRate] = useState(10.5)
  const [loanTenure, setLoanTenure] = useState(36)
  const [emi, setEmi] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)
  const [totalAmount, setTotalAmount] = useState(0)

  useEffect(() => {
    calculateEMI()
  }, [loanAmount, interestRate, loanTenure])

  const calculateEMI = () => {
    const principal = loanAmount
    const ratePerMonth = interestRate / 12 / 100
    const numberOfMonths = loanTenure

    if (ratePerMonth === 0) {
      const monthlyEMI = principal / numberOfMonths
      setEmi(monthlyEMI)
      setTotalAmount(principal)
      setTotalInterest(0)
    } else {
      const emiValue =
        (principal * ratePerMonth * Math.pow(1 + ratePerMonth, numberOfMonths)) /
        (Math.pow(1 + ratePerMonth, numberOfMonths) - 1)
      
      const totalAmountValue = emiValue * numberOfMonths
      const totalInterestValue = totalAmountValue - principal

      setEmi(emiValue)
      setTotalAmount(totalAmountValue)
      setTotalInterest(totalInterestValue)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <HiCalculator className="text-primary-600 text-4xl" />
            </div>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Loan <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Calculator</span>
            </h1>
            <p className="text-lg text-gray-600">
              Calculate your EMI and plan your loan repayment with our easy-to-use calculator
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Calculator Inputs */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">
                  Loan Details
                </h2>

                {/* Loan Amount */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="font-semibold text-gray-700">Loan Amount</label>
                    <span className="text-2xl font-bold text-primary-600">
                      {formatCurrency(loanAmount)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50000"
                    max="10000000"
                    step="50000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full h-2 bg-primary-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹50,000</span>
                    <span>₹1 Crore</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="font-semibold text-gray-700">Interest Rate (per annum)</label>
                    <span className="text-2xl font-bold text-primary-600">{interestRate}%</span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="24"
                    step="0.5"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full h-2 bg-primary-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>6%</span>
                    <span>24%</span>
                  </div>
                </div>

                {/* Loan Tenure */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <label className="font-semibold text-gray-700">Loan Tenure</label>
                    <span className="text-2xl font-bold text-primary-600">
                      {loanTenure} months ({Math.floor(loanTenure / 12)} years)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="84"
                    step="6"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="w-full h-2 bg-primary-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>6 months</span>
                    <span>7 years</span>
                  </div>
                </div>

                {/* EMI Result */}
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl p-8 text-white">
                  <div className="text-center">
                    <p className="text-sm opacity-90 mb-2">Your Monthly EMI</p>
                    <p className="text-4xl font-bold mb-1">{formatCurrency(emi)}</p>
                    <p className="text-xs opacity-75">per month for {loanTenure} months</p>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="space-y-6">
                {/* Summary Cards */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
                    Loan Summary
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                      <span className="text-gray-600">Loan Amount</span>
                      <span className="text-xl font-bold text-gray-900">{formatCurrency(loanAmount)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                      <span className="text-gray-600">Total Interest</span>
                      <span className="text-xl font-bold text-orange-600">{formatCurrency(totalInterest)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                      <span className="text-gray-600">Total Amount Payable</span>
                      <span className="text-xl font-bold text-primary-600">{formatCurrency(totalAmount)}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Loan Tenure</span>
                      <span className="text-xl font-bold text-gray-900">
                        {loanTenure} months ({Math.floor(loanTenure / 12)} years)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Pie Chart Representation */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-6">
                    Principal vs Interest
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Principal Amount</span>
                        <span className="font-semibold">{((loanAmount / totalAmount) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-primary-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${(loanAmount / totalAmount) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{formatCurrency(loanAmount)}</p>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Total Interest</span>
                        <span className="font-semibold">{((totalInterest / totalAmount) * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-orange-500 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${(totalInterest / totalAmount) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{formatCurrency(totalInterest)}</p>
                    </div>
                  </div>
                </div>

                {/* Apply Button */}
                <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl shadow-lg p-8 text-center">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
                    Ready to Apply?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Get started with your loan application today
                  </p>
                  <a
                    href="/apply"
                    className="inline-block bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Apply for Loan
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How EMI is Calculated */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center text-gray-900 mb-8">
              How is EMI Calculated?
            </h2>
            <div className="bg-gray-50 p-8 rounded-2xl">
              <p className="text-gray-700 mb-4">
                EMI (Equated Monthly Installment) is calculated using the following formula:
              </p>
              <div className="bg-white p-6 rounded-lg text-center mb-4">
                <code className="text-lg font-mono text-primary-600">
                  EMI = [P × R × (1+R)^N] / [(1+R)^N-1]
                </code>
              </div>
              <div className="space-y-2 text-gray-600">
                <p><strong>P</strong> = Principal loan amount</p>
                <p><strong>R</strong> = Monthly interest rate (Annual rate / 12 / 100)</p>
                <p><strong>N</strong> = Loan tenure in months</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}