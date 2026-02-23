import React, { useState } from 'react';
import { Plus, Search, Copy, Users, Calendar, AlertCircle } from 'lucide-react';
import { copyToClipboard } from '../../lib/utils';

const SubAgencyList: React.FC = () => {
  const [invitationLink] = useState('https://example.com/invite/ABC123XYZ');
  const [newSubAgentsCount] = useState(5);

  const handleCopyLink = async () => {
    const success = await copyToClipboard(invitationLink);
    if (success) {
      alert('Invitation link copied to clipboard!');
    } else {
      alert('Failed to copy link. Please copy manually.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Sub-agencies</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Sub-agencies</p>
              <p className="text-2xl font-bold text-green-600">0</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">New Sub-agencies</p>
              <p className="text-2xl font-bold text-red-600">{newSubAgentsCount}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Invitation Link */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Invitation Link</h3>
          <div className="flex items-center gap-2 text-red-600 font-medium">
            <AlertCircle className="w-5 h-5" />
            <span>{newSubAgentsCount} new sub-agents</span>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Share this link with potential sub-agencies</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={invitationLink}
                readOnly
                className="flex-1 input bg-gray-50 cursor-not-allowed"
                onClick={(e) => (e.target as HTMLInputElement).select()}
              />
              <button
                onClick={handleCopyLink}
                className="btn-primary flex items-center gap-2"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
            </div>
          </div>
          
          <div className="flex items-end gap-4">
            <button className="btn-secondary flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Sub-agency
            </button>
            <button className="btn-secondary">
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Sub-agency List</h2>
        </div>
        <div className="p-8 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Sub-agencies Found</h3>
          <p className="text-gray-600 mb-6">
            No sub-agencies have been registered yet. Share the invitation link above to start building your sub-agency network.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={handleCopyLink}
              className="btn-primary flex items-center gap-2"
            >
              <Copy className="w-4 h-4" />
              Copy Invitation Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubAgencyList;
