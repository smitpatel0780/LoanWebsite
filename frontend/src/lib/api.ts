// API utility functions for admin panel

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Get auth token from localStorage
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('adminToken');
  }
  return null;
};

// Generic fetch with auth
export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Merge with provided headers
  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(error.detail || `HTTP error! status: ${response.status}`);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    return apiFetch<{ access_token: string; token_type: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  getCurrentUser: async () => {
    return apiFetch<any>('/api/auth/me');
  },
};

// Home API
export const homeAPI = {
  getLoanCategories: async () => apiFetch<any[]>('/api/home/loan-categories'),
  createLoanCategory: async (data: any) =>
    apiFetch<any>('/api/home/loan-categories', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateLoanCategory: async (id: number, data: any) =>
    apiFetch<any>(`/api/home/loan-categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteLoanCategory: async (id: number) =>
    apiFetch<void>(`/api/home/loan-categories/${id}`, {
      method: 'DELETE',
    }),

  getWhyChooseUs: async () => apiFetch<any[]>('/api/home/why-choose-us'),
  createWhyChooseUs: async (data: any) =>
    apiFetch<any>('/api/home/why-choose-us', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateWhyChooseUs: async (id: number, data: any) =>
    apiFetch<any>(`/api/home/why-choose-us/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteWhyChooseUs: async (id: number) =>
    apiFetch<void>(`/api/home/why-choose-us/${id}`, {
      method: 'DELETE',
    }),

  getStats: async () => apiFetch<any[]>('/api/home/stats'),
  createStat: async (data: any) =>
    apiFetch<any>('/api/home/stats', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateStat: async (id: number, data: any) =>
    apiFetch<any>(`/api/home/stats/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteStat: async (id: number) =>
    apiFetch<void>(`/api/home/stats/${id}`, {
      method: 'DELETE',
    }),
};

// About API
export const aboutAPI = {
  getValues: async () => apiFetch<any[]>('/api/about/values'),
  createValue: async (data: any) =>
    apiFetch<any>('/api/about/values', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateValue: async (id: number, data: any) =>
    apiFetch<any>(`/api/about/values/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteValue: async (id: number) =>
    apiFetch<void>(`/api/about/values/${id}`, {
      method: 'DELETE',
    }),

  getTeam: async () => apiFetch<any[]>('/api/about/team'),
  createTeamMember: async (data: any) =>
    apiFetch<any>('/api/about/team', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateTeamMember: async (id: number, data: any) =>
    apiFetch<any>(`/api/about/team/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteTeamMember: async (id: number) =>
    apiFetch<void>(`/api/about/team/${id}`, {
      method: 'DELETE',
    }),

  getStats: async () => apiFetch<any[]>('/api/about/stats'),
  createStat: async (data: any) =>
    apiFetch<any>('/api/about/stats', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateStat: async (id: number, data: any) =>
    apiFetch<any>(`/api/about/stats/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteStat: async (id: number) =>
    apiFetch<void>(`/api/about/stats/${id}`, {
      method: 'DELETE',
    }),
};

// Credit Cards API
export const creditCardsAPI = {
  getAll: async () => apiFetch<any[]>('/api/credit-cards'),
  create: async (data: any) =>
    apiFetch<any>('/api/credit-cards', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: async (id: number, data: any) =>
    apiFetch<any>(`/api/credit-cards/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: async (id: number) =>
    apiFetch<void>(`/api/credit-cards/${id}`, {
      method: 'DELETE',
    }),

  getFeatures: async () => apiFetch<string[]>('/api/credit-cards/features'),
  updateFeatures: async (features: string[]) =>
    apiFetch<string[]>('/api/credit-cards/features', {
      method: 'PUT',
      body: JSON.stringify({ features }),
    }),
};

// Personal Loans API
export const personalLoansAPI = {
  getAll: async () => apiFetch<any[]>('/api/personal-loans'),
  create: async (data: any) => {
    const formData = new FormData();

    // Add text fields
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('rate', data.rate);
    if (data.link) formData.append('link', data.link);
    if (data.detailedDescription) formData.append('detailedDescription', data.detailedDescription);

    // Add JSON fields as strings
    formData.append('benefits', JSON.stringify(data.benefits || []));
    formData.append('eligibility', JSON.stringify(data.eligibility || []));

    // Add image if present
    if (data.image) {
      formData.append('image', data.image);
    }

    const token = getAuthToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return fetch(`${API_BASE_URL}/api/personal-loans`, {
      method: 'POST',
      headers,
      body: formData,
    }).then(async (response) => {
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Request failed' }));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },
  update: async (id: number, data: any) => {
    const formData = new FormData();

    // Add text fields
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('rate', data.rate);
    if (data.link) formData.append('link', data.link);
    if (data.detailedDescription) formData.append('detailedDescription', data.detailedDescription);

    // Add JSON fields as strings
    formData.append('benefits', JSON.stringify(data.benefits || []));
    formData.append('eligibility', JSON.stringify(data.eligibility || []));

    // Add image if present
    if (data.image) {
      formData.append('image', data.image);
    }

    const token = getAuthToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return fetch(`${API_BASE_URL}/api/personal-loans/${id}`, {
      method: 'PUT',
      headers,
      body: formData,
    }).then(async (response) => {
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Request failed' }));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },
  delete: async (id: number) =>
    apiFetch<void>(`/api/personal-loans/${id}`, {
      method: 'DELETE',
    }),

  getFeatures: async () => apiFetch<string[]>('/api/personal-loans/features'),
  updateFeatures: async (features: string[]) =>
    apiFetch<string[]>('/api/personal-loans/features', {
      method: 'PUT',
      body: JSON.stringify({ features }),
    }),
};

// Business Loans API
// Business Loans API
export const businessLoansAPI = {
  getAll: async () => apiFetch<any[]>('/api/business-loans'),
  create: async (data: any) => {
    const formData = new FormData();

    // Add text fields
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('amount', data.amount);
    if (data.icon_name) formData.append('icon_name', data.icon_name);
    formData.append('rate', data.rate);
    if (data.link) formData.append('link', data.link);
    if (data.detailedDescription) formData.append('detailedDescription', data.detailedDescription);

    // Add JSON fields as strings
    formData.append('benefits', JSON.stringify(data.benefits || []));
    formData.append('eligibility', JSON.stringify(data.eligibility || []));

    // Add image if present
    if (data.image) {
      formData.append('image', data.image);
    }

    const token = getAuthToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return fetch(`${API_BASE_URL}/api/business-loans`, {
      method: 'POST',
      headers,
      body: formData,
    }).then(async (response) => {
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Request failed' }));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },
  update: async (id: number, data: any) => {
    const formData = new FormData();

    // Add text fields
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('amount', data.amount);
    if (data.icon_name) formData.append('icon_name', data.icon_name);
    formData.append('rate', data.rate);
    if (data.link) formData.append('link', data.link);
    if (data.detailedDescription) formData.append('detailedDescription', data.detailedDescription);

    // Add JSON fields as strings
    formData.append('benefits', JSON.stringify(data.benefits || []));
    formData.append('eligibility', JSON.stringify(data.eligibility || []));

    // Add image if present
    if (data.image) {
      formData.append('image', data.image);
    }

    const token = getAuthToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return fetch(`${API_BASE_URL}/api/business-loans/${id}`, {
      method: 'PUT',
      headers,
      body: formData,
    }).then(async (response) => {
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Request failed' }));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },
  delete: async (id: number) =>
    apiFetch<void>(`/api/business-loans/${id}`, {
      method: 'DELETE',
    }),

  getFeatures: async () => apiFetch<string[]>('/api/business-loans/features'),
  updateFeatures: async (features: string[]) =>
    apiFetch<string[]>('/api/business-loans/features', {
      method: 'PUT',
      body: JSON.stringify({ features }),
    }),
};


// Contact API
export const contactAPI = {
  getInfo: async () => apiFetch<any[]>('/api/contact/info'),
  createInfo: async (data: any) =>
    apiFetch<any>('/api/contact/info', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateInfo: async (id: number, data: any) =>
    apiFetch<any>(`/api/contact/info/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteInfo: async (id: number) =>
    apiFetch<void>(`/api/contact/info/${id}`, {
      method: 'DELETE',
    }),

  getBranches: async () => apiFetch<any[]>('/api/contact/branches'),
  createBranch: async (data: any) =>
    apiFetch<any>('/api/contact/branches', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateBranch: async (id: number, data: any) =>
    apiFetch<any>(`/api/contact/branches/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteBranch: async (id: number) =>
    apiFetch<void>(`/api/contact/branches/${id}`, {
      method: 'DELETE',
    }),

  getFAQs: async () => apiFetch<any[]>('/api/contact/faqs'),
  createFAQ: async (data: any) =>
    apiFetch<any>('/api/contact/faqs', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateFAQ: async (id: number, data: any) =>
    apiFetch<any>(`/api/contact/faqs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteFAQ: async (id: number) =>
    apiFetch<void>(`/api/contact/faqs/${id}`, {
      method: 'DELETE',
    }),

  getMessages: async () => apiFetch<any[]>('/api/contact/messages'),
  createMessage: async (data: any) =>
    apiFetch<any>('/api/contact/messages', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateMessage: async (id: number, data: any) =>
    apiFetch<any>(`/api/contact/messages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteMessage: async (id: number) =>
    apiFetch<void>(`/api/contact/messages/${id}`, {
      method: 'DELETE',
    }),
};


// Partners API
export const partnersAPI = {
  getAll: async () => apiFetch<any[]>("/api/partners"),
  create: async (data: any) => {
    const formData = new FormData();

    // Add image if present
    if (data.image) {
      formData.append("image", data.image);
    }

    const token = getAuthToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return fetch(`${API_BASE_URL}/api/partners`, {
      method: "POST",
      headers,
      body: formData,
    }).then(async (response) => {
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: "Request failed" }));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },
  update: async (id: number, data: any) => {
    const formData = new FormData();

    // Add text fields
    // Add image if present
    if (data.image) {
      formData.append("image", data.image);
    }

    const token = getAuthToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return fetch(`${API_BASE_URL}/api/partners/${id}`, {
      method: "PUT",
      headers,
      body: formData,
    }).then(async (response) => {
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: "Request failed" }));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },
  delete: async (id: number) =>
    apiFetch<void>(`/api/partners/${id}`, {
      method: "DELETE",
    }),
};