// MNL GROUP Admin Dashboard REST API Service
// Connects to Node.js + Express + Prisma (Neon PostgreSQL) + Cloudinary backend.

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const TOKEN_STORAGE_KEY = 'mnl_admin_token';

export function getAuthToken() {
  return sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function setAuthToken(token) {
  if (token) {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export function clearAuthToken() {
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

let onUnauthorizedHandler = null;
export function registerUnauthorizedHandler(handler) {
  onUnauthorizedHandler = handler;
}

async function apiRequest(path, { method = 'GET', body, headers = {}, isFormData = false } = {}) {
  if (!API_BASE_URL) {
    throw new Error(
      'Backend API URL (VITE_API_URL) is not configured. Set VITE_API_URL in admin-dashboard/.env to connect to the MNL GROUP backend.'
    );
  }

  const token = getAuthToken();
  const requestHeaders = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: requestHeaders,
    body: isFormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (response.status === 401) {
    clearAuthToken();
    if (typeof onUnauthorizedHandler === 'function') {
      onUnauthorizedHandler();
    }
    throw new Error(payload?.error || 'Session expired or invalid credentials. Please sign in again.');
  }

  if (!response.ok || (payload && payload.success === false)) {
    const detailMsg = Array.isArray(payload?.details) && payload.details.length > 0
      ? payload.details.map((d) => `${d.path || d.field || 'field'}: ${d.message}`).join('; ')
      : '';
    throw new Error(detailMsg || payload?.error || `Request failed with status ${response.status}`);
  }

  return payload;
}

export const ApiService = {
  baseUrl: API_BASE_URL,
  isConfigured: Boolean(API_BASE_URL),

  // ==========================================
  // HEALTH & AUTHENTICATION
  // ==========================================
  async checkHealth() {
    if (!API_BASE_URL) return { success: false, configured: false };
    const res = await fetch(`${API_BASE_URL}/api/health`);
    return res.json();
  },

  async login(email, password) {
    const res = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    if (res.token) {
      setAuthToken(res.token);
    }
    return res;
  },

  async getMe() {
    return apiRequest('/api/auth/me');
  },

  async updateProfile(profileData) {
    return apiRequest('/api/auth/profile', {
      method: 'PUT',
      body: profileData,
    });
  },

  async changePassword(currentPassword, newPassword) {
    return apiRequest('/api/auth/change-password', {
      method: 'POST',
      body: { currentPassword, newPassword },
    });
  },

  // ==========================================
  // ADMIN BOOTSTRAP (ALL COLLECTIONS)
  // ==========================================
  async bootstrap() {
    const res = await apiRequest('/api/admin/bootstrap');
    return res.data;
  },

  // ==========================================
  // CLOUDINARY MEDIA UPLOAD
  // ==========================================
  async uploadMedia(file, folder = '') {
    const formData = new FormData();
    formData.append('file', file);
    if (folder) formData.append('folder', folder);

    const res = await apiRequest('/api/upload/media', {
      method: 'POST',
      body: formData,
      isFormData: true,
    });
    return res.data;
  },

  // ==========================================
  // 1. SERVICES CRUD
  // ==========================================
  async createService(serviceData) {
    return apiRequest('/api/admin/services', { method: 'POST', body: serviceData });
  },

  async updateService(id, serviceData) {
    return apiRequest(`/api/admin/services/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: serviceData,
    });
  },

  async deleteService(id) {
    return apiRequest(`/api/admin/services/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 1B. MASTER SERVICE CATEGORIES CRUD
  // ==========================================
  async createServiceCategory(data) {
    return apiRequest('/api/admin/service-categories', { method: 'POST', body: data });
  },

  async updateServiceCategory(id, data) {
    return apiRequest(`/api/admin/service-categories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: data,
    });
  },

  async deleteServiceCategory(id) {
    return apiRequest(`/api/admin/service-categories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  // ==========================================
  // 2. GALLERY CATEGORIES CRUD
  // ==========================================
  async createCategory(categoryData) {
    return apiRequest('/api/admin/categories', { method: 'POST', body: categoryData });
  },

  async updateCategory(id, categoryData) {
    return apiRequest(`/api/admin/categories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: categoryData,
    });
  },

  async deleteCategory(id) {
    return apiRequest(`/api/admin/categories/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 3. DESIGN GALLERY CRUD
  // ==========================================
  async createGalleryItem(itemData) {
    return apiRequest('/api/admin/gallery', { method: 'POST', body: itemData });
  },

  async updateGalleryItem(id, itemData) {
    return apiRequest(`/api/admin/gallery/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: itemData,
    });
  },

  async deleteGalleryItem(id) {
    return apiRequest(`/api/admin/gallery/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 4. PROJECTS CRUD
  // ==========================================
  async createProject(projectData) {
    return apiRequest('/api/admin/projects', { method: 'POST', body: projectData });
  },

  async updateProject(id, projectData) {
    return apiRequest(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: projectData,
    });
  },

  async deleteProject(id) {
    return apiRequest(`/api/admin/projects/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 5. CUSTOMER ENQUIRIES
  // ==========================================
  async updateEnquiryStatus(id, status) {
    return apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { status },
    });
  },

  async deleteEnquiry(id) {
    return apiRequest(`/api/admin/enquiries/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 6. REVIEWS CRUD
  // ==========================================
  async createReview(reviewData) {
    return apiRequest('/api/admin/reviews', { method: 'POST', body: reviewData });
  },

  async updateReview(id, reviewData) {
    return apiRequest(`/api/admin/reviews/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: reviewData,
    });
  },

  async deleteReview(id) {
    return apiRequest(`/api/admin/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 7. TEAM CRUD
  // ==========================================
  async createTeamMember(teamData) {
    return apiRequest('/api/admin/team', { method: 'POST', body: teamData });
  },

  async updateTeamMember(id, teamData) {
    return apiRequest(`/api/admin/team/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: teamData,
    });
  },

  async deleteTeamMember(id) {
    return apiRequest(`/api/admin/team/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 8. HOMEPAGE BANNERS CRUD
  // ==========================================
  async createBanner(bannerData) {
    return apiRequest('/api/admin/banners', { method: 'POST', body: bannerData });
  },

  async updateBanner(id, bannerData) {
    return apiRequest(`/api/admin/banners/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: bannerData,
    });
  },

  async deleteBanner(id) {
    return apiRequest(`/api/admin/banners/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  // ==========================================
  // 9. COMPANY INFO, SOCIAL LINKS & SEO
  // ==========================================
  async updateCompany(companyData) {
    return apiRequest('/api/admin/company', { method: 'PUT', body: companyData });
  },

  async updateSocialLinks(linksData) {
    return apiRequest('/api/admin/social-links', { method: 'PUT', body: linksData });
  },

  async updateSeo(seoData) {
    return apiRequest('/api/admin/seo', { method: 'PUT', body: seoData });
  },
};
