'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  HiHome, HiInformationCircle, HiCreditCard,
  HiCash, HiBriefcase, HiPhone,
  HiChartBar, HiUsers, HiDocumentText,HiCurrencyRupee
} from 'react-icons/hi';
import AdminCard from '@/components/admin/AdminCard';
import AuthGuard from '@/components/admin/AuthGuard';
import { homeAPI, aboutAPI, creditCardsAPI, personalLoansAPI, businessLoansAPI } from '@/lib/api';

function AdminDashboardContent() {
  const [counts, setCounts] = useState({
    loanCategories: 0,
    whyChooseUs: 0,
    homeStats: 0,
    creditCards: 0,
    personalLoans: 0,
    businessLoans: 0,
    aboutValues: 0,
    teamMembers: 0,
    aboutStats: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCounts();
  }, []);

  const loadCounts = async () => {
    try {
      const [
        loanCategories,
        whyChooseUs,
        homeStats,
        creditCards,
        personalLoans,
        businessLoans,
        aboutValues,
        teamMembers,
        aboutStats,
      ] = await Promise.all([
        homeAPI.getLoanCategories(),
        homeAPI.getWhyChooseUs(),
        homeAPI.getStats(),
        creditCardsAPI.getAll(),
        personalLoansAPI.getAll(),
        businessLoansAPI.getAll(),
        aboutAPI.getValues(),
        aboutAPI.getTeam(),
        aboutAPI.getStats(),
      ]);

      setCounts({
        loanCategories: loanCategories.length,
        whyChooseUs: whyChooseUs.length,
        homeStats: homeStats.length,
        creditCards: creditCards.length,
        personalLoans: personalLoans.length,
        businessLoans: businessLoans.length,
        aboutValues: aboutValues.length,
        teamMembers: teamMembers.length,
        aboutStats: aboutStats.length,
      });
    } catch (err) {
      console.error('Failed to load counts:', err);
    } finally {
      setLoading(false);
    }
  };

  const sections = [
    {
      title: 'Home Management',
      icon: HiHome,
      description: 'Manage loan categories, features, and statistics',
      link: '/admin/home',
      color: 'bg-blue-500',
      iconColor: 'text-blue-500',
      count: counts.loanCategories + counts.whyChooseUs + counts.homeStats,
    },
    {
      title: 'About Management',
      icon: HiInformationCircle,
      description: 'Manage company values, team members, and stats',
      link: '/admin/about',
      color: 'bg-green-500',
      iconColor: 'text-green-500',
      count: counts.aboutValues + counts.teamMembers + counts.aboutStats,
    },
    {
      title: 'Credit Cards',
      icon: HiCreditCard,
      description: 'Manage credit card offerings and features',
      link: '/admin/credit-cards',
      color: 'bg-purple-500',
      iconColor: 'text-purple-500',
      count: counts.creditCards,
    },
    {
      title: 'Personal Loans',
      icon: HiCurrencyRupee,
      description: 'Manage personal loan products',
      link: '/admin/personal-loans',
      color: 'bg-orange-500',
      iconColor: 'text-orange-500',
      count: counts.personalLoans,
    },
    {
      title: 'Business Loans',
      icon: HiBriefcase,
      description: 'Manage business loan products',
      link: '/admin/business-loans',
      color: 'bg-teal-500',
      iconColor: 'text-teal-500',
      count: counts.businessLoans,
    },
    {
      title: 'Contact Information',
      icon: HiPhone,
      description: 'Manage contact info, branches, and FAQs',
      link: '/admin/contact',
      color: 'bg-pink-500',
      iconColor: 'text-pink-500',
    },
  ];

  const totalLoanProducts = counts.loanCategories + counts.creditCards + counts.personalLoans + counts.businessLoans;

  const stats = [
    {
      title: 'Total Content Sections',
      value: '6',
      icon: HiDocumentText,
      color: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Active Loan Products',
      value: loading ? '...' : totalLoanProducts.toString(),
      icon: HiChartBar,
      color: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      title: 'Team Members',
      value: loading ? '...' : counts.teamMembers.toString(),
      icon: HiUsers,
      color: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Admin Panel</h2>
        <p className="text-gray-600">Manage all your website content from here</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <AdminCard key={stat.title} className="hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>

      {/* Dashboard Grid */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Management</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Link
              key={section.title}
              href={section.link}
              className="block"
            >
              <AdminCard className="h-full hover:shadow-lg hover:border-gray-300 transition-all cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className={`${section.color} p-3 rounded-lg text-white flex-shrink-0`}>
                    <section.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {section.title}
                      </h3>
                      {!loading && section.count !== undefined && (
                        <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                          {section.count}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{section.description}</p>
                  </div>
                </div>
              </AdminCard>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <AuthGuard>
      <AdminDashboardContent />
    </AuthGuard>
  );
}
