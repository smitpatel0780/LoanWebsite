'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiArrowLeft, HiPencil, HiSave, HiPlus, HiTrash, HiX } from 'react-icons/hi';
import { contactAPI } from '@/lib/api';
import AuthGuard from '@/components/admin/AuthGuard';
import Toast from '@/components/admin/Toast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { useToast } from '@/hooks/useToast';

function ContactManagementContent() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'branches' | 'faqs' | 'messages'>('info');
  
  // Data states
  const [contactInfo, setContactInfo] = useState<any[]>([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  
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
      
      // Load data with better error handling for individual endpoints
      const [infoData, branchesData, faqsData] = await Promise.all([
        contactAPI.getInfo().catch(err => {
          console.error('Failed to load contact info:', err);
          return [];
        }),
        contactAPI.getBranches().catch(err => {
          console.error('Failed to load branches:', err);
          return [];
        }),
        contactAPI.getFAQs().catch(err => {
          console.error('Failed to load FAQs:', err);
          return [];
        }),
      ]);
      
      setContactInfo(infoData);
      setBranches(branchesData);
      setFaqs(faqsData);
      
      // Load messages separately with specific error handling
      try {
        const messagesData = await contactAPI.getMessages();
        setMessages(messagesData);
        console.log('Messages loaded:', messagesData.length);
      } catch (err: any) {
        console.error('Failed to load messages:', err);
        error('Failed to load messages: ' + (err.message || 'Unknown error'));
        setMessages([]);
        
        // Check for authentication errors
        if (err.message?.includes('401') || err.message?.includes('Unauthorized')) {
          error('Authentication required. Please log in again.');
          setTimeout(() => {
            localStorage.removeItem('adminToken');
            window.location.href = '/admin/login';
          }, 2000);
        }
      }
    } catch (err: any) {
      error(err.message || 'Failed to load data');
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
    if (activeTab === 'info') {
      setEditData({
        title: '',
        details: [''],
        icon_name: '',
        color: '',
        bgColor: '',
      });
    } else if (activeTab === 'branches') {
      setEditData({
        city: '',
        address: '',
        phone: '',
      });
    } else if (activeTab === 'faqs') {
      setEditData({
        question: '',
        answer: '',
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
      if (activeTab === 'info') {
        if (isAdding) {
          const newItem = await contactAPI.createInfo(editData);
          setContactInfo(prev => [...prev, newItem]);
        } else if (editingId !== null) {
          await contactAPI.updateInfo(editingId, editData);
          setContactInfo(prev =>
            prev.map(info => (info.id === editingId ? { ...info, ...editData } : info))
          );
        }
      } else if (activeTab === 'branches') {
        if (isAdding) {
          const newItem = await contactAPI.createBranch(editData);
          setBranches(prev => [...prev, newItem]);
        } else if (editingId !== null) {
          await contactAPI.updateBranch(editingId, editData);
          setBranches(prev =>
            prev.map(branch => (branch.id === editingId ? { ...branch, ...editData } : branch))
          );
        }
      } else if (activeTab === 'faqs') {
        if (isAdding) {
          const newItem = await contactAPI.createFAQ(editData);
          setFaqs(prev => [...prev, newItem]);
        } else if (editingId !== null) {
          await contactAPI.updateFAQ(editingId, editData);
          setFaqs(prev =>
            prev.map(faq => (faq.id === editingId ? { ...faq, ...editData } : faq))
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
    const itemType = activeTab === 'info' ? 'contact information' : activeTab === 'branches' ? 'branch' : activeTab === 'faqs' ? 'FAQ' : 'message';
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
      if (activeTab === 'info') {
        await contactAPI.deleteInfo(id);
        setContactInfo(prev => prev.filter(info => info.id !== id));
      } else if (activeTab === 'branches') {
        await contactAPI.deleteBranch(id);
        setBranches(prev => prev.filter(branch => branch.id !== id));
      } else if (activeTab === 'faqs') {
        await contactAPI.deleteFAQ(id);
        setFaqs(prev => prev.filter(faq => faq.id !== id));
      } else if (activeTab === 'messages') {
        await contactAPI.deleteMessage(id);
        setMessages(prev => prev.filter(msg => msg.id !== id));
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

    if (activeTab === 'info') {
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={editData.title}
              onChange={(e) => updateEditField('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g., Phone, Email, Address"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Details</label>
            {editData.details.map((detail: string, index: number) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={detail}
                  onChange={(e) => {
                    const newDetails = [...editData.details];
                    newDetails[index] = e.target.value;
                    updateEditField('details', newDetails);
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                />
                <button
                  onClick={() => {
                    const newDetails = editData.details.filter((_: any, i: number) => i !== index);
                    updateEditField('details', newDetails);
                  }}
                  className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  <HiX className="w-5 h-5" />
                </button>
              </div>
            ))}
            <button
              onClick={() => updateEditField('details', [...editData.details, ''])}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              + Add Detail
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Icon Name (optional)</label>
              <input
                type="text"
                value={editData.icon_name || ''}
                onChange={(e) => updateEditField('icon_name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="e.g., HiPhone"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color (optional)</label>
              <input
                type="text"
                value={editData.color || ''}
                onChange={(e) => updateEditField('color', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="e.g., blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">BG Color (optional)</label>
              <input
                type="text"
                value={editData.bgColor || ''}
                onChange={(e) => updateEditField('bgColor', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="e.g., bg-blue-50"
              />
            </div>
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
    } else if (activeTab === 'branches') {
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              value={editData.city}
              onChange={(e) => updateEditField('city', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea
              value={editData.address}
              onChange={(e) => updateEditField('address', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="text"
              value={editData.phone}
              onChange={(e) => updateEditField('phone', e.target.value)}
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
    } else if (activeTab === 'faqs') {
      return (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
            <input
              type="text"
              value={editData.question}
              onChange={(e) => updateEditField('question', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Answer</label>
            <textarea
              value={editData.answer}
              onChange={(e) => updateEditField('answer', e.target.value)}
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
              <h1 className="text-2xl font-bold text-gray-900">Contact Management</h1>
            </div>
            {activeTab !== 'messages' && (
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
              >
                <HiPlus className="w-5 h-5" />
                Add New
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
              onClick={() => { setActiveTab('info'); handleCancel(); }}
              className={`${
                activeTab === 'info'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Contact Info ({contactInfo.length})
            </button>
            <button
              onClick={() => { setActiveTab('branches'); handleCancel(); }}
              className={`${
                activeTab === 'branches'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Branches ({branches.length})
            </button>
            <button
              onClick={() => { setActiveTab('faqs'); handleCancel(); }}
              className={`${
                activeTab === 'faqs'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              FAQs ({faqs.length})
            </button>
            <button
              onClick={() => { setActiveTab('messages'); handleCancel(); }}
              className={`${
                activeTab === 'messages'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Messages ({messages.length})
            </button>
          </nav>
        </div>

        {/* Add/Edit Form */}
        {(isAdding || editingId !== null) && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {isAdding ? 'Add New' : 'Edit'} {
                activeTab === 'info' ? 'Contact Info' :
                activeTab === 'branches' ? 'Branch' : 'FAQ'
              }
            </h2>
            {renderForm()}
          </div>
        )}

        {/* Content */}
        <div className="space-y-4">
          {/* Contact Info */}
          {activeTab === 'info' && contactInfo.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No contact information found. Click "Add New" to create one.</p>
            </div>
          )}
          {activeTab === 'info' &&
            contactInfo.map((info) => (
              <div key={info.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{info.title}</h3>
                    <ul className="list-disc list-inside text-gray-600 mt-1">
                      {info.details?.map((detail: string, idx: number) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                    {(info.icon_name || info.color || info.bgColor) && (
                      <div className="flex gap-3 mt-2 text-sm text-gray-500">
                        {info.icon_name && <span>Icon: {info.icon_name}</span>}
                        {info.color && <span>Color: {info.color}</span>}
                        {info.bgColor && <span>BG: {info.bgColor}</span>}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(info)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <HiPencil className="inline mr-1 w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => showDeleteConfirm(info.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      <HiTrash className="inline mr-1 w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}

          {/* Branches */}
          {activeTab === 'branches' && branches.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No branches found. Click "Add New" to create one.</p>
            </div>
          )}
          {activeTab === 'branches' &&
            branches.map((branch) => (
              <div key={branch.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{branch.city}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(branch)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <HiPencil className="inline mr-1 w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => showDeleteConfirm(branch.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      <HiTrash className="inline mr-1 w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 mb-2">{branch.address}</p>
                <div className="text-sm">
                  <span className="font-medium text-gray-700">Phone:</span>
                  <p className="text-gray-600">{branch.phone}</p>
                </div>
              </div>
            ))}

          {/* FAQs */}
          {activeTab === 'faqs' && faqs.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No FAQs found. Click "Add New" to create one.</p>
            </div>
          )}
          {activeTab === 'faqs' &&
            faqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 flex-1">{faq.question}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(faq)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      <HiPencil className="inline mr-1 w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => showDeleteConfirm(faq.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      <HiTrash className="inline mr-1 w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 mt-2">{faq.answer}</p>
              </div>
            ))}

          {/* Contact Messages */}
          {activeTab === 'messages' && messages.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
              <p>No messages received yet.</p>
            </div>
          )}
          {activeTab === 'messages' &&
            messages.map((msg) => (
              <div key={msg.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{msg.name}</h3>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        msg.status === 'new' ? 'bg-green-100 text-green-800' :
                        msg.status === 'read' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {msg.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1 mb-3">
                      <p><span className="font-medium">Email:</span> {msg.email}</p>
                      {msg.phone && <p><span className="font-medium">Phone:</span> {msg.phone}</p>}
                      <p><span className="font-medium">Subject:</span> {msg.subject}</p>
                      <p className="text-xs text-gray-500">
                        Received: {new Date(msg.created_at).toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <p className="text-gray-700 whitespace-pre-wrap">{msg.message}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 ml-4">
                    {msg.status === 'new' && (
                      <button
                        onClick={async () => {
                          try {
                            await contactAPI.updateMessage(msg.id, { status: 'read' });
                            setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, status: 'read' } : m));
                            success('Marked as read');
                          } catch (err: any) {
                            error(err.message || 'Failed to update status');
                          }
                        }}
                        className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm whitespace-nowrap"
                      >
                        Mark as Read
                      </button>
                    )}
                    {msg.status === 'read' && (
                      <button
                        onClick={async () => {
                          try {
                            await contactAPI.updateMessage(msg.id, { status: 'replied' });
                            setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, status: 'replied' } : m));
                            success('Marked as replied');
                          } catch (err: any) {
                            error(err.message || 'Failed to update status');
                          }
                        }}
                        className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm whitespace-nowrap"
                      >
                        Mark as Replied
                      </button>
                    )}
                    <button
                      onClick={() => showDeleteConfirm(msg.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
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

export default function ContactManagement() {
  return (
    <AuthGuard>
      <ContactManagementContent />
    </AuthGuard>
  );
}
