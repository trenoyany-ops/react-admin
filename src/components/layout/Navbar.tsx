import React from 'react';
import { Menu, Bell, User, ChevronDown, Globe } from 'lucide-react';
import { useSidebar } from '../../hooks/useSidebar';

interface NavbarProps {
  toggleSidebar: () => void;
  breadcrumbs: string[];
}

export const Navbar: React.FC<NavbarProps> = ({ toggleSidebar, breadcrumbs }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
          >
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
          
          {/* Breadcrumb */}
          <nav className="hidden md:flex items-center gap-2 text-sm text-gray-600">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                <span>{crumb}</span>
                {index < breadcrumbs.length - 1 && (
                  <span className="text-gray-300">/</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
            <Globe className="w-4 h-4 text-gray-600" />
            <select className="text-sm bg-transparent border-none outline-none">
              <option>EN</option>
              <option>中文</option>
              <option>ES</option>
            </select>
          </div>

          {/* Notifications */}
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
            <Bell className="w-6 h-6 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium">
              A
            </div>
            <span className="text-sm font-medium text-gray-700">Admin User</span>
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </div>
    </header>
  );
};