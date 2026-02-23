import React from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../lib/constants';
import { useSidebar } from '../../hooks/useSidebar';

// Icon components for premium look
const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  recharge: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  topup: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  family: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  members: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  withdrawal: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-red-400 to-red-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  'daily-report': () => (
    <div className="w-5 h-5 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  settlement: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  weekly: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  subagency: () => (
    <div className="w-5 h-5 bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  'subagency-list': () => (
    <div className="w-5 h-5 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  'subagency-daily': () => (
    <div className="w-5 h-5 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
  'subagency-weekly': () => (
    <div className="w-5 h-5 bg-gradient-to-br from-lime-400 to-lime-600 rounded-lg flex items-center justify-center">
      <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
    </div>
  ),
};

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
  currentPath: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar, currentPath }) => {
  const isActive = (path: string) => currentPath === path || currentPath.startsWith(path + '/');

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className="h-screen w-64 bg-slate-900 text-slate-200 flex flex-col">
        {/* Logo/Header Area */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-slate-950">
          {isOpen && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                <div className="w-4 h-4 bg-white rounded shadow-inner"></div>
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Admin</h1>
                <p className="text-xs text-slate-400">Dashboard</p>
              </div>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="lg:hidden ml-auto p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-slate-300" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {/* Main Navigation */}
          <div className="space-y-1 px-2">
            {NAV_ITEMS.map((item) => {
              const isSectionActive = item.children 
                ? item.children.some(child => isActive(child.path))
                : isActive(item.path);

              return (
                <div key={item.id}>
                  {/* Section Label for grouped items */}
                  {item.id === 'family' && (
                    <div className="px-4 mt-6 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Family Management
                    </div>
                  )}
                  
                  {item.id === 'subagency' && (
                    <div className="px-4 mt-6 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Sub-agency Management
                    </div>
                  )}

                  {/* Main Item */}
                  <a
                    href={item.path}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isSectionActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-center w-6 h-6">
                      {IconMap[item.icon] ? React.createElement(IconMap[item.icon]) : null}
                    </div>
                    {isOpen && (
                      <span className="text-sm font-medium">{item.title}</span>
                    )}
                  </a>
                  
                  {/* Submenu */}
                  {item.children && isOpen && (
                    <div className="ml-9 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <a
                          key={child.id}
                          href={child.path}
                          className={`block px-3 py-2 rounded-md text-sm transition-all duration-200 ${
                            isActive(child.path)
                              ? 'text-white bg-blue-600/20 border-l-2 border-blue-400'
                              : 'text-slate-400 hover:text-white hover:bg-slate-800'
                          }`}
                        >
                          {child.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
};
