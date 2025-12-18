'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiArrowLeft, HiPencil, HiSave, HiX, HiPlus, HiTrash } from 'react-icons/hi';
import { aboutAPI } from '@/lib/api';
import AuthGuard from '@/components/admin/AuthGuard';
import Toast from '@/components/admin/Toast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { useToast } from '@/hooks/useToast';
import { ICON_MAP, getIcon } from '@/lib/iconMapping';

function AboutManagementContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'values' | 'team' | 'stats'>('values');
  
  // Data states
  const [values, setValues] = useState<any[]>([]);
  const [team, setTeam] = useState<any[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  
  // Edit states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  // Confirm dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    itemId: number | null;
    title: string;
    message: string;
  }>({
    isOpen: false,
    itemId: null,
    title: '',
    message: '',
  });
  
  // Toast notifications
  const { toasts, showToast, removeToast, success, error } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [valuesData, teamData, statsData] = await Promise.all([
        aboutAPI.getValues(),
        aboutAPI.getTeam(),
        aboutAPI.getStats(),
      ]);
      setValues(valuesData);
      setTeam(teamData);
      setStats(statsData);
    } catch (err: any) {
      error(err.message || 'Failed to load data');
      if (err.message.includes('401')) {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin/login';
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setEditData({ ...item });
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    if (activeTab === 'values') {
      setEditData({
        title: '',
        description: '',
        icon_name: '',
      });
    } else if (activeTab === 'team') {
      setEditData({
        name: '',
        position: '',
        description: '',
      });
    } else if (activeTab === 'stats') {
      setEditData({
        value: '',
        label: '',
      });
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData(null);
    setIsAdding(false);
  };

  const handleSave = async () => {
    if (!editData) return;

    try {
      setSaving(true);
      if (activeTab === 'values') {
        if (isAdding) {
          const newItem = await aboutAPI.createValue(editData);
          setValues(prev => [...prev, newItem]);
        } else if (editingId !== null) {
          await aboutAPI.updateValue(editingId, editData);
          setValues(prev =>
            prev.map(val => (val.id === editingId ? { ...val, ...editData } : val))
          );
        }
      } else if (activeTab === 'team') {
        if (isAdding) {
          const newItem = await aboutAPI.createTeamMember(editData);
          setTeam(prev => [...prev, newItem]);
        } else if (editingId !== null) {
          await aboutAPI.updateTeamMember(editingId, editData);
          setTeam(prev =>
            prev.map(member => (member.id === editingId ? { ...member, ...editData } : member))
          );
        }
      } else if (activeTab === 'stats') {
        if (isAdding) {
          const newItem = await aboutAPI.createStat(editData);
          setStats(prev => [...prev, newItem]);
        } else if (editingId !== null) {
          await aboutAPI.updateStat(editingId, editData);
          setStats(prev =>
            prev.map(stat => (stat.id === editingId ? { ...stat, ...editData } : stat))
          );
        }
      }
      handleCancel();
      success(isAdding ? 'Added successfully!' : 'Updated successfully!');
    } catch (err: any) {
      error(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const showDeleteConfirm = (id: number) => {
    const itemType = activeTab === 'values' ? 'company value' : activeTab === 'team' ? 'team member' : 'statistic';
    setConfirmDialog({
      isOpen: true,
      itemId: id,
      title: 'Confirm Delete',
      message: `Are you sure you want to delete this ${itemType}? This action cannot be undone.`,
    });
  };

  const handleConfirmDelete = async () => {
    const id = confirmDialog.itemId;
    setConfirmDialog({ isOpen: false, itemId: null, title: '', message: '' });
    
    if (!id) return;

    try {
      if (activeTab === 'values') {
        await aboutAPI.deleteValue(id);
        setValues(prev => prev.filter(val => val.id !== id));
      } else if (activeTab === 'team') {
        await aboutAPI.deleteTeamMember(id);
        setTeam(prev => prev.filter(member => member.id !== id));
      } else if (activeTab === 'stats') {
        await aboutAPI.deleteStat(id);
        setStats(prev => prev.filter(stat => stat.id !== id));
      }
      success('Deleted successfully!');
    } catch (err: any) {
      error(err.message || 'Failed to delete');
    }
  };

  const handleCancelDelete = () => {
    setConfirmDialog({ isOpen: false, itemId: null, title: '', message: '' });
  };

  const updateEditField = (field: string, value: any) => {
    setEditData((prev: any) => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const renderForm = () => {
    if (!editData) return null;

    if (activeTab === 'values') {
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={editData.title}
              onChange={(e) => updateEditField('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={editData.description}
              onChange={(e) => updateEditField('description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Icon Name</label>
            <input
              type="text"
              value={editData.icon_name || ''}
              onChange={(e) => updateEditField('icon_name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g., HiShieldCheck, HiUserGroup, HiLightningBolt"
            />
          
            {editData.icon_name && (
              <div className="mt-2 flex items-center gap-2 text-blue-600">
                {(() => {
                  const IconComponent = getIcon(editData.icon_name);
                  return <IconComponent className="w-6 h-6" />;
                })()}
                <span className="text-sm text-gray-600">Preview</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              <HiSave className="inline mr-1 w-5 h-5" />
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      );
    } else if (activeTab === 'team') {
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={editData.name}
              onChange={(e) => updateEditField('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
            <input
              type="text"
              value={editData.position}
              onChange={(e) => updateEditField('position', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={editData.description}
              onChange={(e) => updateEditField('description', e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              <HiSave className="inline mr-1 w-5 h-5" />
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      );
    } else if (activeTab === 'stats') {
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
            <input
              type="text"
              value={editData.value}
              onChange={(e) => updateEditField('value', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g., 10,000+, 99%"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
            <input
              type="text"
              value={editData.label}
              onChange={(e) => updateEditField('label', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              <HiSave className="inline mr-1 w-5 h-5" />
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link
                href="/admin"
                className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <HiArrowLeft className="w-6 h-6" />
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">About Page Management</h1>
            </div>
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
            >
              <HiPlus className="w-5 h-5" />
              Add New
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => { setActiveTab('values'); handleCancel(); }}
              className={`${
                activeTab === 'values'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Company Values ({values.length})
            </button>
            <button
              onClick={() => { setActiveTab('team'); handleCancel(); }}
              className={`${
                activeTab === 'team'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Team Members ({team.length})
            </button>
            <button
              onClick={() => { setActiveTab('stats'); handleCancel(); }}
              className={`${
                activeTab === 'stats'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Statistics ({stats.length})
            </button>
          </nav>
        </div>

        {/* Add/Edit Form */}
        {(isAdding || editingId !== null) && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {isAdding ? 'Add New' : 'Edit'} {
                activeTab === 'values' ? 'Company Value' :
                activeTab === 'team' ? 'Team Member' : 'Statistic'
              }
            </h2>
            {renderForm()}
          </div>
        )}

        {/* Content */}
        <div className="space-y-4">
          {/* Company Values */}
          {activeTab === 'values' && values.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No company values found. Click "Add New" to create one.</p>
            </div>
          )}
          {activeTab === 'values' &&
            values.map((value) => (
              <div key={value.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-start gap-3">
                    {value.icon_name && (() => {
                      const IconComponent = getIcon(value.icon_name);
                      return <IconComponent className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />;
                    })()}
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{value.title}</h3>
                      {value.icon_name && (
                        <p className="text-xs text-gray-500 mt-1">Icon: {value.icon_name}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(value)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <HiPencil className="inline mr-1 w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => showDeleteConfirm(value.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      <HiTrash className="inline mr-1 w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 mt-2">{value.description}</p>
              </div>
            ))}

          {/* Team Members */}
          {activeTab === 'team' && team.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No team members found. Click "Add New" to create one.</p>
            </div>
          )}
          {activeTab === 'team' &&
            team.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-blue-600 font-medium">{member.position}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(member)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <HiPencil className="inline mr-1 w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => showDeleteConfirm(member.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      <HiTrash className="inline mr-1 w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 mt-2">{member.description}</p>
              </div>
            ))}

          {/* Statistics */}
          {activeTab === 'stats' && stats.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No statistics found. Click "Add New" to create one.</p>
            </div>
          )}
          {activeTab === 'stats' &&
            stats.map((stat) => (
              <div key={stat.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                    <p className="text-gray-600">{stat.label}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(stat)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <HiPencil className="inline mr-1 w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => showDeleteConfirm(stat.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      <HiTrash className="inline mr-1 w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Toast Notifications */}
        <div className="fixed top-4 right-4 z-50 space-y-2">
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </div>
      </main>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default function AboutManagement() {
  return (
    <AuthGuard>
      <AboutManagementContent />
    </AuthGuard>
  );
}
