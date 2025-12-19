'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiArrowLeft, HiPencil, HiSave, HiX, HiPlus, HiTrash } from 'react-icons/hi';
import { partnersAPI } from '@/lib/api';
import AuthGuard from '@/components/admin/AuthGuard';
import Toast from '@/components/admin/Toast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { useToast } from '@/hooks/useToast';

function PartnersManagementContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Data states
  const [partners, setPartners] = useState<any[]>([]);

  // Edit states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Confirm dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    itemId: number | null;
  }>({
    isOpen: false,
    itemId: null,
  });

  // Toast notifications
  const { toasts, showToast, removeToast, success, error } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const partnersData = await partnersAPI.getAll();
      setPartners(partnersData);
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
    setEditData({ ...item, image: null });
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setEditData({
      image_url: null,
      image: null,
    });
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
      if (isAdding) {
        const newItem = await partnersAPI.create(editData);
        setPartners(prev => [...prev, newItem]);
      } else if (editingId !== null) {
        await partnersAPI.update(editingId, editData);
        setPartners(prev =>
          prev.map(partner => (partner.id === editingId ? { ...partner, ...editData } : partner))
        );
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
    setConfirmDialog({
      isOpen: true,
      itemId: id,
    });
  };

  const handleConfirmDelete = async () => {
    const id = confirmDialog.itemId;
    setConfirmDialog({ isOpen: false, itemId: null });

    if (!id) return;

    try {
      await partnersAPI.delete(id);
      setPartners(prev => prev.filter(partner => partner.id !== id));
      success('Deleted successfully!');
    } catch (err: any) {
      error(err.message || 'Failed to delete');
    }
  };

  const handleCancelDelete = () => {
    setConfirmDialog({ isOpen: false, itemId: null });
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
              <h1 className="text-2xl font-bold text-gray-900">Partners Management</h1>
            </div>
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
            >
              <HiPlus className="w-5 h-5" />
              Add Partner Image
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add/Edit Form */}
        {(isAdding || editingId !== null) && editData && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {isAdding ? 'Add New Partner Image' : 'Update Partner Image'}
            </h2>
            <div className="space-y-4">
              {editData.image_url && !editData.image && (
                <div className="w-32 h-20 mb-3 rounded-lg overflow-hidden border bg-gray-100">
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL}/${editData.image_url}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* NEW IMAGE PREVIEW */}
              {editData.image && (
                <div className="w-32 h-20 mb-3 rounded-lg overflow-hidden border bg-gray-100">
                  <img
                    src={URL.createObjectURL(editData.image)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  updateEditField('image', e.target.files?.[0] || null)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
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
          </div>
        )}

        {/* Partners List */}
        <div className="space-y-4">
          {partners.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No partner images found. Click "Add New Partner Image" to create one.</p>
            </div>
          )}
          {partners.map((partner) => (
            <div key={partner.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  {partner.image_url && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden border bg-gray-100">
                      <img
                        src={`${process.env.NEXT_PUBLIC_API_URL}/${partner.image_url}`}
                        alt="Partner"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-gray-600">Partner Image #{partner.id}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(partner)}
                    className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    <HiPencil className="inline mr-1 w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => showDeleteConfirm(partner.id)}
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
      </main>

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

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title="Confirm Delete"
        message="Are you sure you want to delete this partner image? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default function PartnersManagement() {
  return (
    <AuthGuard>
      <PartnersManagementContent />
    </AuthGuard>
  );
}