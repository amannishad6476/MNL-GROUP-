// MNL GROUP Customer Website API Service Layer
// Fetches live published website content from the Express + Prisma backend
// and submits customer enquiries to PostgreSQL.

import {
  initialServices,
  initialProjects,
  initialGallery,
  initialReviews,
  initialCompanyInfo,
} from './initialData';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

async function publicRequest(path, { method = 'GET', body, timeoutMs = 10000 } = {}) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_URL is not configured');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    if (!response.ok || (payload && payload.success === false)) {
      throw new Error(payload?.error || `Backend request failed (${response.status})`);
    }

    return payload;
  } finally {
    clearTimeout(timer);
  }
}

export const ApiService = {
  baseUrl: API_BASE_URL,
  isConfigured: Boolean(API_BASE_URL),

  /**
   * Fetch all public website collections (company, banners, services, categories,
   * gallery, projects, reviews, team, social links, SEO, FAQs) in one request.
   */
  getSiteData: async () => {
    const res = await publicRequest('/api/site-data');
    return res.data;
  },

  /**
   * Submit Customer Consultation / Multi-Service Enquiry
   * Persists to Neon PostgreSQL via POST /api/enquiries
   */
  submitEnquiry: async (enquiryData) => {
    if (!API_BASE_URL) {
      throw new Error(
        'Enquiry service endpoint (VITE_API_URL) is not configured. Please call or WhatsApp us directly.'
      );
    }
    return publicRequest('/api/enquiries', {
      method: 'POST',
      body: enquiryData,
      timeoutMs: 12000,
    });
  },

  getServices: async () => {
    if (!API_BASE_URL) return { success: true, data: initialServices };
    return publicRequest('/api/services');
  },

  getServiceBySlug: async (slug) => {
    if (!API_BASE_URL) {
      const found = initialServices.find((s) => s.slug === slug);
      return { success: Boolean(found), data: found || null };
    }
    return publicRequest(`/api/services/${encodeURIComponent(slug)}`);
  },

  getProjects: async () => {
    if (!API_BASE_URL) return { success: true, data: initialProjects };
    return publicRequest('/api/projects');
  },

  getGallery: async () => {
    if (!API_BASE_URL) return { success: true, data: initialGallery };
    return publicRequest('/api/gallery');
  },

  getCompanyInfo: async () => {
    if (!API_BASE_URL) return { success: true, data: initialCompanyInfo };
    return publicRequest('/api/company');
  },

  getReviews: async () => {
    if (!API_BASE_URL) return { success: true, data: initialReviews };
    return publicRequest('/api/reviews');
  },
};
