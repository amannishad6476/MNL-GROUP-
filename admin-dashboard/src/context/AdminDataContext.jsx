import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ApiService } from '../data/apiService';
import { useAdminAuth } from './AdminAuthContext';

const AdminDataContext = createContext();

function normalizeCompany(company) {
  if (!company) return {};
  return {
    ...company,
    phoneAlt: company.altPhone || company.phoneAlt || '',
    license: company.licenseNumber || company.license || '',
  };
}

function normalizeSocialLinks(socialLinks) {
  if (!socialLinks) return {};
  if (!Array.isArray(socialLinks) && typeof socialLinks === 'object') {
    return socialLinks;
  }
  const map = {};
  if (Array.isArray(socialLinks)) {
    for (const item of socialLinks) {
      if (item?.id) {
        map[item.id] = item.url || '';
      }
    }
  }
  return map;
}

function normalizeSeo(seo) {
  if (!seo) return {};
  return {
    ...seo,
    title: seo.title || seo.metaTitle || '',
    description: seo.description || seo.metaDescription || '',
  };
}

function normalizeBanners(banners) {
  if (!Array.isArray(banners)) return [];
  return banners.map((b) => ({
    ...b,
    image: b.image || b.imageUrl || '',
    imageUrl: b.imageUrl || b.image || '',
    ctaText: b.ctaText || b.primaryButtonText || 'Explore Services',
    ctaLink: b.ctaLink || b.primaryButtonLink || '/services',
  }));
}

export function AdminDataProvider({ children }) {
  const { isAuthenticated } = useAdminAuth();

  const [company, setCompany] = useState({});
  const [socialLinks, setSocialLinks] = useState({});
  const [banners, setBanners] = useState([]);
  const [serviceCategories, setServiceCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [projects, setProjects] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [team, setTeam] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [seo, setSeo] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sync = useCallback(async () => {
    if (!isAuthenticated || !ApiService.isConfigured) {
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await ApiService.bootstrap();
      setCompany(normalizeCompany(data.company));
      setSocialLinks(normalizeSocialLinks(data.socialLinks));
      setBanners(normalizeBanners(data.banners));
      setServiceCategories(Array.isArray(data.serviceCategories) ? data.serviceCategories : []);
      setServices(Array.isArray(data.services) ? data.services : []);
      setCategories(Array.isArray(data.categories) ? data.categories : []);
      setGallery(Array.isArray(data.gallery) ? data.gallery : []);
      setProjects(Array.isArray(data.projects) ? data.projects : []);
      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
      setTeam(Array.isArray(data.team) ? data.team : []);
      setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : []);
      setSeo(normalizeSeo(data.seo));
    } catch (err) {
      setError(err?.message || 'Failed to load dashboard data from backend.');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && ApiService.isConfigured) {
      sync();
    }
  }, [isAuthenticated, sync]);

  return (
    <AdminDataContext.Provider
      value={{
        company,
        socialLinks,
        banners,
        serviceCategories,
        services,
        categories,
        gallery,
        projects,
        reviews,
        team,
        enquiries,
        seo,
        loading,
        error,
        refresh: sync,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export const useAdminData = () => useContext(AdminDataContext);
