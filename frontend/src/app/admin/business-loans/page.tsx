'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiArrowLeft, HiPencil, HiSave, HiX, HiPlus, HiTrash } from 'react-icons/hi';
import { businessLoansAPI } from '@/lib/api';
import AuthGuard from '@/components/admin/AuthGuard';
import Toast from '@/components/admin/Toast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { useToast } from '@/hooks/useToast';

function BusinessLoansManagementContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'loans' | 'features'>('loans');

  // Data states
  const [loans, setLoans] = useState<any[]>([]);
  const [features, setFeatures] = useState<string[]>([]);

  // Edit states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editingFeatures, setEditingFeatures] = useState(false);
  const [featuresData, setFeaturesData] = useState<string[]>([]);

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
      const [loansData, featuresData] = await Promise.all([
        businessLoansAPI.getAll(),
        businessLoansAPI.getFeatures(),
      ]);
      setLoans(loansData);
      setFeatures(featuresData);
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
      title: '',
      description: '',
      amount: '',
      icon_name: '',
      rate: '',
      link: '',
      detailedDescription: '',
      benefits: [''],
      eligibility: [''],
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
        const newItem = await businessLoansAPI.create(editData);
        setLoans(prev => [...prev, newItem]);
      } else if (editingId !== null) {
        await businessLoansAPI.update(editingId, editData);
        setLoans(prev =>
          prev.map(loan => (loan.id === editingId ? { ...loan, ...editData } : loan))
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
      await businessLoansAPI.delete(id);
      setLoans(prev => prev.filter(loan => loan.id !== id));
      success('Deleted successfully!');
    } catch (err: any) {
      error(err.message || 'Failed to delete');
    }
  };

  const handleCancelDelete = () => {
    setConfirmDialog({ isOpen: false, itemId: null });
  };

  const handleEditFeatures = () => {
    setEditingFeatures(true);
    setFeaturesData([...features]);
  };

  const handleSaveFeatures = async () => {
    try {
      setSaving(true);
      // Filter out empty strings before sending
      const validFeatures = featuresData.filter(f => f.trim() !== '');
      const updatedFeatures = await businessLoansAPI.updateFeatures(validFeatures);
      setFeatures(updatedFeatures);
      setEditingFeatures(false);
      success('Features updated successfully!');
    } catch (err: any) {
      error(err.message || 'Failed to update features');
    } finally {
      setSaving(false);
    }
  };

  const addFeature = () => {
    setFeaturesData(prev => [...prev, '']);
  };

  const updateFeature = (index: number, value: string) => {
    setFeaturesData(prev => prev.map((f, i) => i === index ? value : f));
  };

  const removeFeature = (index: number) => {
    setFeaturesData(prev => prev.filter((_, i) => i !== index));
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
              <h1 className="text-2xl font-bold text-gray-900">Business Loans Management</h1>
            </div>
            {activeTab === 'loans' && (
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
              >
                <HiPlus className="w-5 h-5" />
                Add Loan
              </button>
            )}
            {activeTab === 'features' && !editingFeatures && (
              <button
                onClick={handleEditFeatures}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
              >
                <HiPencil className="w-5 h-5" />
                Edit Features
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => { setActiveTab('loans'); handleCancel(); }}
              className={`${
                activeTab === 'loans'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Business Loans ({loans.length})
            </button>
            <button
              onClick={() => { setActiveTab('features'); handleCancel(); setEditingFeatures(false); }}
              className={`${
                activeTab === 'features'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              General Features ({features.length})
            </button>
          </nav>
        </div>

        {/* Loans Tab */}
        {activeTab === 'loans' && (
          <>
            {/* Add/Edit Form */}
            {(isAdding || editingId !== null) && editData && (
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                  {isAdding ? 'Add New Business Loan' : 'Edit Business Loan'}
                </h2>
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
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                      <input
                        type="text"
                        value={editData.amount}
                        onChange={(e) => updateEditField('amount', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="e.g., Up to ₹50,00,000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate</label>
                      <input
                        type="text"
                        value={editData.rate}
                        onChange={(e) => updateEditField('rate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Icon Name (optional)</label>
                      <input
                        type="text"
                        value={editData.icon_name || ''}
                        onChange={(e) => updateEditField('icon_name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="e.g., HiBriefcase"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Link (optional)</label>
                      <input
                        type="text"
                        value={editData.link || ''}
                        onChange={(e) => updateEditField('link', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description (optional)</label>
                    <textarea
                      value={editData.detailedDescription || ''}
                      onChange={(e) => updateEditField('detailedDescription', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Benefits</label>
                    {editData.benefits.map((benefit: string, index: number) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={benefit}
                          onChange={(e) => {
                            const newBenefits = [...editData.benefits];
                            newBenefits[index] = e.target.value;
                            updateEditField('benefits', newBenefits);
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                        />
                        <button
                          onClick={() => {
                            const newBenefits = editData.benefits.filter((_: any, i: number) => i !== index);
                            updateEditField('benefits', newBenefits);
                          }}
                          className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                        >
                          <HiX className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => updateEditField('benefits', [...editData.benefits, ''])}
                      className="text-blue-600 hover:text-blue-700 text-sm"
                    >
                      + Add Benefit
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Eligibility</label>
                    {editData.eligibility.map((item: string, index: number) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={item}
                          onChange={(e) => {
                            const newEligibility = [...editData.eligibility];
                            newEligibility[index] = e.target.value;
                            updateEditField('eligibility', newEligibility);
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                        />
                        <button
                          onClick={() => {
                            const newEligibility = editData.eligibility.filter((_: any, i: number) => i !== index);
                            updateEditField('eligibility', newEligibility);
                          }}
                          className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                        >
                          <HiX className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => updateEditField('eligibility', [...editData.eligibility, ''])}
                      className="text-blue-600 hover:text-blue-700 text-sm"
                    >
                      + Add Eligibility Criterion
                    </button>
                  </div>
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

            {/* Loans List */}
            <div className="space-y-4">
              {loans.length === 0 && (
                <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                  <p>No business loans found. Click "Add New Loan" to create one.</p>
                </div>
              )}
              {loans.map((loan) => (
                <div key={loan.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{loan.title}</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(loan)}
                        className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        <HiPencil className="inline mr-1 w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => showDeleteConfirm(loan.id)}
                        className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                      >
                        <HiTrash className="inline mr-1 w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                  {loan.image_url && (
                    <div className="w-36 h-24 mt-3 rounded-xl overflow-hidden border bg-gray-100 shadow-sm">
                      <img
                        src={`${process.env.NEXT_PUBLIC_API_URL}/${loan.image_url}`}
                        alt={loan.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <p className="text-gray-600 mb-3">{loan.description}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <span className="font-medium text-gray-700">Amount:</span>
                      <p className="text-gray-600">{loan.amount}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Interest Rate:</span>
                      <p className="text-gray-600">{loan.rate}</p>
                    </div>
                    {loan.icon_name && (
                      <div>
                        <span className="font-medium text-gray-700">Icon:</span>
                        <p className="text-gray-600">{loan.icon_name}</p>
                      </div>
                    )}
                    {loan.link && (
                      <div>
                        <span className="font-medium text-gray-700">Link:</span>
                        <p className="text-gray-600 truncate">{loan.link}</p>
                      </div>
                    )}
                  </div>
                  {loan.detailedDescription && (
                    <div className="mb-3">
                      <span className="font-medium text-gray-700">Details:</span>
                      <p className="text-gray-600 text-sm">{loan.detailedDescription}</p>
                    </div>
                  )}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <span className="font-medium text-gray-700">Benefits:</span>
                      <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                        {loan.benefits?.map((benefit: string, idx: number) => (
                          <li key={idx}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Eligibility:</span>
                      <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                        {loan.eligibility?.map((item: string, idx: number) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Features Tab */}
        {activeTab === 'features' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">General Business Loan Features</h2>
            {editingFeatures ? (
              <div className="space-y-4">
                {featuresData.map((feature, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                      placeholder="Feature description"
                    />
                    <button
                      onClick={() => removeFeature(index)}
                      className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                    >
                      <HiX className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={addFeature}
                  className="text-blue-600 hover:text-blue-700 text-sm"
                >
                  + Add Feature
                </button>
                <div className="flex gap-2 pt-4">
                  <button
                    onClick={handleSaveFeatures}
                    disabled={saving}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                  >
                    <HiSave className="inline mr-1 w-5 h-5" />
                    {saving ? 'Saving...' : 'Save Features'}
                  </button>
                  <button
                    onClick={() => setEditingFeatures(false)}
                    className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <ul className="list-disc list-inside space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="text-gray-700">{feature}</li>
                ))}
              </ul>
            )}
          </div>
        )}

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
        title="Confirm Delete"
        message="Are you sure you want to delete this business loan? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default function BusinessLoansManagement() {
  return (
    <AuthGuard>
      <BusinessLoansManagementContent />
    </AuthGuard>
  );
}
