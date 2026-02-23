import type { Member, PaginatedResponse, MemberFilters } from '../types';
import { format } from 'date-fns';

// Mock data generator
const generateMockMembers = (count: number): Member[] => {
  return Array.from({ length: count }, (_, index) => {
    const statusOptions: Member['status'][] = ['active', 'inactive', 'suspended'];
    const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
    
    return {
      id: `member-${index + 1}`,
      memberId: `MEM${1000 + index}`,
      nickname: `User${index + 1}`,
      joiningTime: format(new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd HH:mm:ss'),
      lastOnlineTime: format(new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd HH:mm:ss'),
      status,
      phoneNumber: `+1234567${String(index + 1).padStart(4, '0')}`,
      email: `user${index + 1}@example.com`,
      bonus: Math.floor(Math.random() * 1000),
      estimatedAmount: Math.floor(Math.random() * 5000),
      numberOfMembers: Math.floor(Math.random() * 100),
    };
  });
};

// Mock data
const MOCK_MEMBERS = generateMockMembers(200);

export const api = {
  // Members API
  getMembers: async (
    page: number = 1,
    pageSize: number = 50,
    filters?: MemberFilters,
    sortBy?: string
  ): Promise<PaginatedResponse<Member>> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    let filteredMembers = [...MOCK_MEMBERS];

    // Apply filters
    if (filters?.memberId) {
      filteredMembers = filteredMembers.filter(member =>
        member.memberId.toLowerCase().includes(filters.memberId!.toLowerCase())
      );
    }

    if (filters?.nickname) {
      filteredMembers = filteredMembers.filter(member =>
        member.nickname.toLowerCase().includes(filters.nickname!.toLowerCase())
      );
    }

    if (filters?.status && filters.status !== 'all') {
      filteredMembers = filteredMembers.filter(member => member.status === filters.status);
    }

    // Apply sorting
    if (sortBy) {
      filteredMembers.sort((a, b) => {
        const [field, direction] = sortBy.split(':');
        const aVal = a[field as keyof Member];
        const bVal = b[field as keyof Member];
        
        if (aVal === undefined || bVal === undefined) return 0;
        if (aVal < bVal) return direction === 'desc' ? 1 : -1;
        if (aVal > bVal) return direction === 'desc' ? -1 : 1;
        return 0;
      });
    }

    const total = filteredMembers.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const data = filteredMembers.slice(startIndex, endIndex);

    return {
      data,
      total,
      page,
      pageSize,
      totalPages,
    };
  },

  // Kick out member
  kickOutMember: async (memberId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In real app, this would make an API call
    console.log(`Kicking out member: ${memberId}`);
  },

  // Examine member
  examineMember: async (memberId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In real app, this would make an API call
    console.log(`Examining member: ${memberId}`);
  },

  // Get statistics
  getStatistics: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      totalMembers: MOCK_MEMBERS.length,
      activeMembers: MOCK_MEMBERS.filter(m => m.status === 'active').length,
      inactiveMembers: MOCK_MEMBERS.filter(m => m.status === 'inactive').length,
      suspendedMembers: MOCK_MEMBERS.filter(m => m.status === 'suspended').length,
    };
  },
};