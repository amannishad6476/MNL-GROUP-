import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  initialCompanyInfo,
  initialSocialLinks,
  initialBanners,
  initialServiceCategories,
  initialServices,
  initialCategories,
  initialGallery,
  initialProjects,
  initialWhyChooseUs,
  initialProcessSteps,
  initialReviews,
  initialTeam,
  initialFaqs,
  initialSeo,
} from '../data/initialData';
import { lucknowPageData, upCitiesData } from '../data/locationsData';
import { ApiService } from '../data/apiService';

const SiteContext = createContext();

export function SiteProvider({ children }) {
  const [company, setCompany] = useState(initialCompanyInfo);
  const [socialLinks, setSocialLinks] = useState(initialSocialLinks);
  const [banners, setBanners] = useState(initialBanners);
  const [serviceCategories, setServiceCategories] = useState(initialServiceCategories);
  const [services, setServices] = useState(initialServices);
  const [categories, setCategories] = useState(initialCategories);
  const [gallery, setGallery] = useState(initialGallery);
  const [projects, setProjects] = useState(initialProjects);
  const [whyChooseUs, setWhyChooseUs] = useState(initialWhyChooseUs);
  const [processSteps, setProcessSteps] = useState(initialProcessSteps);
  const [reviews, setReviews] = useState(initialReviews);
  const [team, setTeam] = useState(initialTeam);
  const [faqs, setFaqs] = useState(initialFaqs);
  const [seo, setSeo] = useState(initialSeo);

  const [loading, setLoading] = useState(Boolean(ApiService.isConfigured));
  const [error, setError] = useState('');
  const [dataSource, setDataSource] = useState(ApiService.isConfigured ? 'loading' : 'static');

  const fetchSiteContent = useCallback(async () => {
    if (!ApiService.isConfigured) {
      setLoading(false);
      setDataSource('static');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await ApiService.getSiteData();
      if (!data) {
        setDataSource('static');
        return;
      }

      if (data.company) setCompany((prev) => ({ ...prev, ...data.company }));
      if (Array.isArray(data.socialLinks) && data.socialLinks.length > 0) {
        setSocialLinks(data.socialLinks);
      }
      if (Array.isArray(data.banners)) setBanners(data.banners);
      if (Array.isArray(data.serviceCategories)) setServiceCategories(data.serviceCategories);
      if (Array.isArray(data.services)) setServices(data.services);
      if (Array.isArray(data.categories)) setCategories(data.categories);
      if (Array.isArray(data.gallery)) setGallery(data.gallery);
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (Array.isArray(data.reviews)) setReviews(data.reviews);
      if (Array.isArray(data.team)) setTeam(data.team);
      if (Array.isArray(data.whyChooseUs) && data.whyChooseUs.length > 0) {
        setWhyChooseUs(data.whyChooseUs);
      }
      if (Array.isArray(data.processSteps) && data.processSteps.length > 0) {
        setProcessSteps(data.processSteps);
      }
      if (Array.isArray(data.faqs) && data.faqs.length > 0) {
        setFaqs(data.faqs);
      }
      if (data.seo && Object.keys(data.seo).length > 0) {
        setSeo((prev) => ({
          ...prev,
          ...data.seo,
          metaTitle: data.seo.metaTitle || data.seo.title || prev.metaTitle,
          metaDescription:
            data.seo.metaDescription || data.seo.description || prev.metaDescription,
        }));
      }

      setDataSource('api');
    } catch (err) {
      setError(err?.message || 'Unable to reach live server. Showing cached site content.');
      setDataSource('fallback');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSiteContent();
  }, [fetchSiteContent]);

  return (
    <SiteContext.Provider
      value={{
        company,
        socialLinks,
        banners,
        serviceCategories,
        services,
        categories,
        gallery,
        projects,
        whyChooseUs,
        processSteps,
        reviews,
        team,
        faqs,
        seo,
        lucknowInfo: lucknowPageData,
        upCities: upCitiesData,
        loading,
        error,
        dataSource,
        refreshSiteData: fetchSiteContent,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export const useSite = () => useContext(SiteContext);
