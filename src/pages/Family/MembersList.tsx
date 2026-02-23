import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, User, Calendar, Clock, Settings, Trash2 } from 'lucide-react';
import { DataTable } from '../../components/tables/DataTable';
import { api } from '../../lib/api';
import type { Member } from '../../types';

const columns = [
  {
    accessorKey: 'no',
    header: 'No.',
    cell: ({ row }: { row: any }) => row.index + 1,
  },
  {
    accessorKey: 'memberId',
    header: 'Member ID',
    cell: ({ row }: { row: any }) => (
      <span className="font-medium text-gray-900">{row.original.memberId}</span>
    ),
  },
  {
    accessorKey: 'nickname',
    header: 'Member Nickname',
    cell: ({ row }: { row: any }) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-primary" />
        </div>
        <span>{row.original.nickname}</span>
      </div>
    ),
  },
  {
    accessorKey: 'joiningTime',
    header: 'Joining Time',
    cell: ({ row }: { row: any }) => (
      <div className="flex items-center gap-1 text-gray-600">
        <Calendar className="w-4 h-4" />
        <span>{row.original.joiningTime}</span>
      </div>
    ),
  },
  {
    accessorKey: 'lastOnlineTime',
    header: 'Last Online Time',
    cell: ({ row }: { row: any }) => (
      <div className="flex items-center gap-1 text-gray-600">
        <Clock className="w-4 h-4" />
        <span>{row.original.lastOnlineTime}</span>
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }: { row: any }) => {
      const status = row.original.status;
      const statusColor = status === 'active' ? 'text-green-600 bg-green-100' : 
                         status === 'inactive' ? 'text-yellow-600 bg-yellow-100' : 
                         'text-red-600 bg-red-100';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}>
          {status.toUpperCase()}
        </span>
      );
    },
  },
  {
    accessorKey: 'operation',
    header: 'Operation',
    cell: ({ row }: { row: any }) => (
      <div className="flex gap-2">
        <button
          onClick={() => handleKickOut(row.original.memberId)}
          className="btn-danger flex items-center gap-1 text-sm"
        >
          <Trash2 className="w-4 h-4" />
          Kick Out
        </button>
      </div>
    ),
  },
];

async function handleKickOut(memberId: string) {
  if (confirm(`Are you sure you want to kick out member ${memberId}?`)) {
    try {
      await api.kickOutMember(memberId);
      // In a real app, you would refetch the data or update the state
      alert('Member kicked out successfully');
    } catch (error) {
      console.error('Error kicking out member:', error);
      alert('Failed to kick out member');
    }
  }
}

export const MembersList: React.FC = () => {
  const [data, setData] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    memberId: '',
    nickname: '',
    status: 'all',
  });

  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await api.getMembers(1, 50, {
        memberId: filters.memberId || undefined,
        nickname: filters.nickname || undefined,
        status: filters.status === 'all' ? undefined : filters.status,
      });
      setData(result.data);
      setTotal(result.total);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  const handleInquiry = () => {
    fetchData();
  };

  const handleAdd = () => {
    // In a real app, this would open a modal or navigate to an add form
    alert('Add member functionality would be implemented here');
  };

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Members</p>
              <p className="text-2xl font-bold text-gray-900">{total}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Members</p>
              <p className="text-2xl font-bold text-green-600">{data.filter(m => m.status === 'active').length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Inactive Members</p>
              <p className="text-2xl font-bold text-yellow-600">{data.filter(m => m.status === 'inactive').length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Suspended Members</p>
              <p className="text-2xl font-bold text-red-600">{data.filter(m => m.status === 'suspended').length}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Member ID</label>
            <input
              type="text"
              placeholder="Enter Member ID"
              value={filters.memberId}
              onChange={(e) => setFilters({ ...filters, memberId: e.target.value })}
              className="input"
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Member Nickname</label>
            <input
              type="text"
              placeholder="Enter Member Nickname"
              value={filters.nickname}
              onChange={(e) => setFilters({ ...filters, nickname: e.target.value })}
              className="input"
            />
          </div>
          
          <div className="flex items-end gap-4">
            <button
              onClick={handleInquiry}
              className="btn-primary flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              Inquiry
            </button>
            
            <button
              onClick={handleAdd}
              className="btn-secondary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Members List</h2>
        </div>
        <DataTable
          columns={columns}
          data={data}
          isLoading={loading}
          emptyMessage="No members found"
        />
      </div>
    </div>
  );
};