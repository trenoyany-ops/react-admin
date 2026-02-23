// User and Authentication Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'agent' | 'subagent';
}

// Member Types
export interface Member {
  id: string;
  memberId: string;
  nickname: string;
  joiningTime: string;
  lastOnlineTime: string;
  status: 'active' | 'inactive' | 'suspended';
  phoneNumber?: string;
  email?: string;
  bonus?: number;
  estimatedAmount?: number;
  numberOfMembers?: number;
}

// Table Types
export interface TableState {
  pageIndex: number;
  pageSize: number;
  sortBy: Array<{
    id: string;
    desc: boolean;
  }>;
}

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

// Filter Types
export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface MemberFilters {
  memberId?: string;
  nickname?: string;
  status?: string;
  dateRange?: DateRange;
}

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Navigation Types
export interface NavItem {
  id: string;
  title: string;
  path: string;
  icon: string;
  children?: NavItem[];
}