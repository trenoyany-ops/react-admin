import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { useSidebar as useSidebarHook } from '../../hooks/useSidebar';

const BREADCRUMB_MAP: Record<string, string[]> = {
  '/dashboard': ['Dashboard'],
  '/recharge-agent': ['Recharge Agent'],
  '/topup-management': ['Top up Management'],
  '/family/members': ['Family Management', 'Members List'],
  '/family/withdrawal': ['Family Management', 'Withdrawal Management'],
  '/family/daily-report': ['Family Management', 'Daily Report'],
  '/family/settlement': ['Family Management', 'Settlement'],
  '/family/weekly': ['Family Management', 'Weekly Statistical'],
  '/subagency/list': ['Sub-agency Management', 'Sub-agency List'],
  '/subagency/daily': ['Sub-agency Management', 'Sub-agent Daily Report'],
  '/subagency/weekly': ['Sub-agency Management', 'Sub-agent Weekly Settlement'],
};

export const MainLayout: React.FC = () => {
  const location = useLocation();
  const { isOpen, toggleSidebar } = useSidebarHook();
  
  const breadcrumbs = BREADCRUMB_MAP[location.pathname] || ['Dashboard'];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-slate-900 text-white flex-col">
        <Sidebar 
          isOpen={true} 
          toggleSidebar={toggleSidebar} 
          currentPath={location.pathname} 
        />
      </aside>
      
      {/* Mobile Sidebar Drawer */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:hidden
      `}>
        <Sidebar 
          isOpen={isOpen} 
          toggleSidebar={toggleSidebar} 
          currentPath={location.pathname} 
        />
      </aside>
      
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b px-4 lg:px-6 flex items-center justify-between sticky top-0 z-20">
          <Navbar 
            toggleSidebar={toggleSidebar} 
            breadcrumbs={breadcrumbs} 
          />
        </header>
        
        {/* Page Content */}
        <section className="flex-1 p-4 lg:p-6 overflow-auto">
          <Outlet />
        </section>
      </main>
    </div>
  );
};
