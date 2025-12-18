'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiArrowLeft, HiPencil, HiSave, HiX, HiPlus, HiTrash } from 'react-icons/hi';
import { creditCardsAPI } from '@/lib/api';
import AuthGuard from '@/components/admin/AuthGuard';
import Toast from '@/components/admin/Toast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { useToast } from '@/hooks/useToast';

function CreditCardsManagementContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'cards' | 'features'>('cards');
  
  // Data states
  const [cards, setCards] = useState<any[]>([]);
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
      const [cardsData, featuresData] = await Promise.all([
        creditCardsAPI.getAll(),
        creditCardsAPI.getFeatures(),
      ]);
      setCards(cardsData);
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
    setEditData({ ...item });
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setEditData({
      name: '',
      type: '',
      cashback: '',
      annualFee: '',
      benefits: [''],
      color: '',
      link: '',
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
        const newItem = await creditCardsAPI.create(editData);
        setCards(prev => [...prev, newItem]);
      } else if (editingId !== null) {
        await creditCardsAPI.update(editingId, editData);
        setCards(prev =>
          prev.map(card => (card.id === editingId ? { ...card, ...editData } : card))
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
      await creditCardsAPI.delete(id);
      setCards(prev => prev.filter(card => card.id !== id));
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
      const updatedFeatures = await creditCardsAPI.updateFeatures(validFeatures);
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
              <h1 className="text-2xl font-bold text-gray-900">Credit Cards Management</h1>
            </div>
            {activeTab === 'cards' && (
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
              >
                <HiPlus className="w-5 h-5" />
                Add Card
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
              onClick={() => { setActiveTab('cards'); handleCancel(); }}
              className={`${
                activeTab === 'cards'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Credit Cards ({cards.length})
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

        {/* Cards Tab */}
        {activeTab === 'cards' && (
          <>
            {/* Add/Edit Form */}
            {(isAdding || editingId !== null) && editData && (
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                  {isAdding ? 'Add New Credit Card' : 'Edit Credit Card'}
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Name</label>
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => updateEditField('name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                      <input
                        type="text"
                        value={editData.type}
                        onChange={(e) => updateEditField('type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="e.g., Travel Rewards, Cash Back"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Cashback</label>
                      <input
                        type="text"
                        value={editData.cashback}
                        onChange={(e) => updateEditField('cashback', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="e.g., Up to 5%"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Annual Fee</label>
                      <input
                        type="text"
                        value={editData.annualFee}
                        onChange={(e) => updateEditField('annualFee', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="e.g., ₹0, ₹950"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Color (optional)</label>
                      <input
                        type="text"
                        value={editData.color || ''}
                        onChange={(e) => updateEditField('color', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="e.g., blue, purple"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Application Link (optional)</label>
                      <input
                        type="text"
                        value={editData.link || ''}
                        onChange={(e) => updateEditField('link', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        placeholder="e.g., https://example.com/apply"
                      />
                    </div>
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

            {/* Cards List */}
            <div className="space-y-4">
              {cards.length === 0 && (
                <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                  <p>No credit cards found. Click "Add New Card" to create one.</p>
                </div>
              )}
              {cards.map((card) => (
                <div key={card.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{card.name}</h3>
                      <p className="text-blue-600 font-medium">{card.type}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(card)}
                        className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        <HiPencil className="inline mr-1 w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => showDeleteConfirm(card.id)}
                        className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                      >
                        <HiTrash className="inline mr-1 w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-3">
                    <div>
                      <span className="font-medium text-gray-700">Cashback:</span>
                      <p className="text-gray-600">{card.cashback}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Annual Fee:</span>
                      <p className="text-gray-600">{card.annualFee}</p>
                    </div>
                    {card.color && (
                      <div>
                        <span className="font-medium text-gray-700">Color:</span>
                        <p className="text-gray-600">{card.color}</p>
                      </div>
                    )}
                    {card.link && (
                      <div>
                        <span className="font-medium text-gray-700">Application Link:</span>
                        <p className="text-gray-600 truncate">{card.link}</p>
                      </div>
                    )}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Benefits:</span>
                    <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                      {card.benefits?.map((benefit: string, idx: number) => (
                        <li key={idx}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Features Tab */}
        {activeTab === 'features' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">General Credit Card Features</h2>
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
        message="Are you sure you want to delete this credit card? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default function CreditCardsManagement() {
  return (
    <AuthGuard>
      <CreditCardsManagementContent />
    </AuthGuard>
  );
}
