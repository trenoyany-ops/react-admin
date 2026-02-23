import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { Dashboard } from '../pages/Dashboard';
import { RechargeAgent } from '../pages/RechargeAgent';
import { TopUpManagement } from '../pages/TopUpManagement';
import { MembersList } from '../pages/Family/MembersList';

// Family Management Pages
const WithdrawalManagement = React.lazy(() => import('../pages/Family/WithdrawalManagement'));
const DailyReport = React.lazy(() => import('../pages/Family/DailyReport'));
const Settlement = React.lazy(() => import('../pages/Family/Settlement'));
const WeeklyStatistical = React.lazy(() => import('../pages/Family/WeeklyStatistical'));

// Sub-agency Management Pages
const SubAgencyList = React.lazy(() => import('../pages/SubAgency/SubAgencyList'));
const SubAgencyDaily = React.lazy(() => import('../pages/SubAgency/SubAgencyDaily'));
const SubAgencyWeekly = React.lazy(() => import('../pages/SubAgency/SubAgencyWeekly'));

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

export const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        <Route path="/" element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="recharge-agent" element={<RechargeAgent />} />
          <Route path="topup-management" element={<TopUpManagement />} />
          
          {/* Family Management Routes */}
          <Route path="family/members" element={<MembersList />} />
          <Route path="family/withdrawal" element={
            <React.Suspense fallback={<LoadingSpinner />}>
              <WithdrawalManagement />
            </React.Suspense>
          } />
          <Route path="family/daily-report" element={
            <React.Suspense fallback={<LoadingSpinner />}>
              <DailyReport />
            </React.Suspense>
          } />
          <Route path="family/settlement" element={
            <React.Suspense fallback={<LoadingSpinner />}>
              <Settlement />
            </React.Suspense>
          } />
          <Route path="family/weekly" element={
            <React.Suspense fallback={<LoadingSpinner />}>
              <WeeklyStatistical />
            </React.Suspense>
          } />
          
          {/* Sub-agency Management Routes */}
          <Route path="subagency/list" element={
            <React.Suspense fallback={<LoadingSpinner />}>
              <SubAgencyList />
            </React.Suspense>
          } />
          <Route path="subagency/daily" element={
            <React.Suspense fallback={<LoadingSpinner />}>
              <SubAgencyDaily />
            </React.Suspense>
          } />
          <Route path="subagency/weekly" element={
            <React.Suspense fallback={<LoadingSpinner />}>
              <SubAgencyWeekly />
            </React.Suspense>
          } />
        </Route>
        
        {/* 404 Page */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};