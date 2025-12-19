'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  HiHome, 
  HiInformationCircle, 
  HiCreditCard, 
  HiBriefcase, 
  HiPhone,
  HiViewGrid,
  HiCurrencyRupee,
  HiUserGroup
} from 'react-icons/hi';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: HiViewGrid,
      href: '/admin',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Home Management',
      icon: HiHome,
      href: '/admin/home',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'About Management',
      icon: HiInformationCircle,
      href: '/admin/about',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Credit Cards',
      icon: HiCreditCard,
      href: '/admin/credit-cards',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Personal Loans',
      icon: HiCurrencyRupee,
      href: '/admin/personal-loans',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Business Loans',
      icon: HiBriefcase,
      href: '/admin/business-loans',
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
    },
    {
      title: 'Contact Information',
      icon: HiPhone,
      href: '/admin/contact',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
    },
    {
      title: 'Partners Management',
      icon: HiUserGroup,
      href: '/admin/partners',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
    },
  ];

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-40 h-screen
          w-64 bg-white border-r border-gray-200
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-200">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h2 className="font-bold text-lg text-gray-900">Admin Panel</h2>
              <p className="text-xs text-gray-500">Loan Website CMS</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-3">
              {menuItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`
                        flex items-center gap-3 px-3 py-2.5 rounded-lg
                        transition-all duration-200
                        ${
                          active
                            ? `${item.bgColor} ${item.color} font-medium shadow-sm`
                            : 'text-gray-700 hover:bg-gray-50'
                        }
                      `}
                    >
                      <item.icon className={`w-5 h-5 ${active ? item.color : 'text-gray-400'}`} />
                      <span className="text-sm">{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="text-xs text-gray-500">
              <p className="font-medium">Admin Portal v1.0</p>
              <p className="mt-1">© {new Date().getFullYear()} PaisaGuru</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
