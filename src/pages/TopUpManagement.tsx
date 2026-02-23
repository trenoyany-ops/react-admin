import React, { useState } from 'react';
import { Search, Plus, Calendar, Filter, User, DollarSign, Clock } from 'lucide-react';
import { DataTable } from '../components/tables/DataTable';

const columns = [
  {
    accessorKey: 'no',
    header: 'No.',
    cell: ({ row }: { row: any }) => row.index + 1,
  },
  {
    accessorKey: 'userId',
    header: 'User ID',
    cell: ({ row }: { row: any }) => (
      <span className="font-medium text-gray-900">{row.original.userId}</span>
    ),
  },
  {
    accessorKey: 'userNickname',
    header: 'User Nickname',
    cell: ({ row }: { row: any }) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
          <User className="w-4 h-4 text-primary" />
        </div>
        <span>{row.original.userNickname}</span>
      </div>
    ),
  },
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }: { row: any }) => (
      <div className="flex items-center gap-1 text-gray-600">
        <Calendar className="w-4 h-4" />
        <span>{row.original.date}</span>
      </div>
    ),
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    cell: ({ row }: { row: any }) => (
      <div className="flex items-center gap-1 text-green-600 font-medium">
        <DollarSign className="w-4 h-4" />
        <span>{row.original.amount}</span>
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }: { row: any }) => {
      const status = row.original.status;
      const statusColor = status === 'completed' ? 'text-green-600 bg-green-100' : 
                         status === 'pending' ? 'text-yellow-600 bg-yellow-100' : 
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
    cell: () => (
      <div className="flex gap-2">
        <button className="btn-secondary text-sm">View Details</button>
      </div>
    ),
  },
];

const mockData = []; // Empty data for now

export const TopUpManagement: React.FC = () => {
  const [filters, setFilters] = useState({
    userId: '',
    userNickname: '',
    dateRange: {
      start: null as Date | null,
      end: null as Date | null,
    },
    status: 'all',
  });

  const handleInquiry = () => {
    // In a real app, this would fetch data based on filters
    console.log('Filters:', filters);
  };

  const handleAdd = () => {
    // In a real app, this would open a modal or navigate to an add form
    alert('Add top-up functionality would be implemented here');
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="card p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
            <input
              type="text"
              placeholder="Enter User ID"
              value={filters.userId}
              onChange={(e) => setFilters({ ...filters, userId: e.target.value })}
              className="input"
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">User Nickname</label>
            <input
              type="text"
              placeholder="Enter User Nickname"
              value={filters.userNickname}
              onChange={(e) => setFilters({ ...filters, userNickname: e.target.value })}
              className="input"
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <div className="flex gap-2">
              <input
                type="date"
                value={filters.dateRange.start ? filters.dateRange.start.toISOString().split('T')[0] : ''}
                onChange={(e) => setFilters({ 
                  ...filters, 
                  dateRange: { ...filters.dateRange, start: e.target.value ? new Date(e.target.value) : null }
                })}
                className="input flex-1"
              />
              <span className="self-center text-gray-500">to</span>
              <input
                type="date"
                value={filters.dateRange.end ? filters.dateRange.end.toISOString().split('T')[0] : ''}
                onChange={(e) => setFilters({ 
                  ...filters, 
                  dateRange: { ...filters.dateRange, end: e.target.value ? new Date(e.target.value) : null }
                })}
                className="input flex-1"
              />
            </div>
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="input"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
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

      {/* Empty State */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Top Up Management</h2>
        </div>
        <div className="p-8 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Top-up Records Found</h3>
          <p className="text-gray-600 mb-6">
            No top-up records match your current filters. Try adjusting your search criteria or add new top-up records.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={handleAdd}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Top-up Record
            </button>
            <button
              onClick={() => setFilters({
                userId: '',
                userNickname: '',
                dateRange: { start: null, end: null },
                status: 'all',
              })}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Top-ups</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-green-600">0</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">0</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};