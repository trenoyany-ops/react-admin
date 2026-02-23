export const APP_NAME = 'Admin Dashboard';
export const DEFAULT_PAGE_SIZE = 50;
export const SIDEBAR_WIDTH = 250;
export const SIDEBAR_COLLAPSED_WIDTH = 60;

export const NAV_ITEMS = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    path: '/dashboard',
    icon: 'dashboard',
  },
  {
    id: 'recharge-agent',
    title: 'Recharge Agent',
    path: '/recharge-agent',
    icon: 'recharge',
  },
  {
    id: 'topup-management',
    title: 'Top up Management',
    path: '/topup-management',
    icon: 'topup',
  },
  {
    id: 'family',
    title: 'Family Management',
    path: '/family/members',
    icon: 'family',
    children: [
      {
        id: 'family-members',
        title: 'Members List',
        path: '/family/members',
        icon: 'members',
      },
      {
        id: 'family-withdrawal',
        title: 'Withdrawal Management',
        path: '/family/withdrawal',
        icon: 'withdrawal',
      },
      {
        id: 'family-daily-report',
        title: 'Daily Report',
        path: '/family/daily-report',
        icon: 'daily-report',
      },
      {
        id: 'family-settlement',
        title: 'Settlement',
        path: '/family/settlement',
        icon: 'settlement',
      },
      {
        id: 'family-weekly',
        title: 'Weekly Statistical',
        path: '/family/weekly',
        icon: 'weekly',
      },
    ],
  },
  {
    id: 'subagency',
    title: 'Sub-agency Management',
    path: '/subagency/list',
    icon: 'subagency',
    children: [
      {
        id: 'subagency-list',
        title: 'Sub-agency List',
        path: '/subagency/list',
        icon: 'subagency-list',
      },
      {
        id: 'subagency-daily',
        title: 'Sub-agent Daily Report',
        path: '/subagency/daily',
        icon: 'subagency-daily',
      },
      {
        id: 'subagency-weekly',
        title: 'Sub-agent Weekly Settlement',
        path: '/subagency/weekly',
        icon: 'subagency-weekly',
      },
    ],
  },
];

export const STATUS_OPTIONS = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'suspended', label: 'Suspended' },
];

export const PAYMENT_METHODS = [
  { value: 'usdt', label: 'USDT' },
  { value: 'epay', label: 'EPAY' },
];

export const EXPERIENCE_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];