import { z } from 'zod';

export function sanitizeString(val) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

const cleanStr = (min = 0, max = 5000) =>
  z.preprocess(
    (v) => (v === undefined || v === null ? '' : sanitizeString(String(v))),
    z.string().min(min).max(max)
  );

export const loginSchema = z.object({
  email: cleanStr(3, 180).pipe(z.string().email('Valid email address is required.')),
  password: z.string().min(6, 'Password must be at least 6 characters.').max(200),
});

export const updateProfileSchema = z.object({
  name: cleanStr(2, 120).optional(),
  email: cleanStr(3, 180).pipe(z.string().email()).optional(),
  avatar: cleanStr(0, 1000).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(200),
});

export const enquiryCreateSchema = z.object({
  name: cleanStr(2, 150),
  phone: cleanStr(6, 30),
  email: cleanStr(0, 180).optional().default(''),
  location: cleanStr(0, 250).optional().default(''),
  service: cleanStr(0, 200).optional().default(''),
  services: z.array(cleanStr(1, 200)).optional().default([]),
  selectedServices: z.array(cleanStr(1, 200)).optional(),
  type: cleanStr(0, 150).optional().default('General Enquiry'),
  message: cleanStr(0, 4000).optional().default(''),
  description: cleanStr(0, 4000).optional(),
  attachmentName: cleanStr(0, 300).nullable().optional(),
});

export const serviceSchema = z.object({
  title: cleanStr(2, 200),
  slug: cleanStr(1, 200).optional(),
  categoryCode: cleanStr(1, 10).optional().default('A'),
  categoryName: cleanStr(1, 150).optional(),
  category: cleanStr(1, 150).optional(),
  categoryId: z.string().nullable().optional(),
  icon: cleanStr(1, 60).optional().default('Building2'),
  tagline: cleanStr(0, 300).optional().default(''),
  shortDesc: cleanStr(2, 1000),
  fullDesc: cleanStr(0, 6000).optional().default(''),
  features: z.array(cleanStr(1, 400)).optional().default([]),
  deliverables: z.array(cleanStr(1, 400)).optional().default([]),
  benefits: z.array(cleanStr(1, 400)).optional().default([]),
  workingProcess: z.array(z.any()).optional().default([]),
  relatedServices: z.array(cleanStr(1, 200)).optional().default([]),
  image: cleanStr(0, 1500).optional().default(''),
  imagePublicId: cleanStr(0, 300).nullable().optional(),
  featured: z.boolean().optional().default(false),
  isSample: z.boolean().optional().default(true),
  active: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const serviceCategorySchema = z.object({
  code: cleanStr(1, 10),
  name: cleanStr(2, 150),
  title: cleanStr(2, 200).optional(),
  slug: cleanStr(1, 200).optional(),
  icon: cleanStr(1, 60).optional().default('Building2'),
  shortDesc: cleanStr(2, 1000),
  longDesc: cleanStr(0, 4000).optional().default(''),
  image: cleanStr(0, 1500).optional().default(''),
  imagePublicId: cleanStr(0, 300).nullable().optional(),
  subServices: z.array(cleanStr(1, 200)).optional().default([]),
  sortOrder: z.number().int().optional().default(0),
  active: z.boolean().optional().default(true),
});

export const galleryCategorySchema = z.object({
  name: cleanStr(2, 150),
  slug: cleanStr(1, 180).optional(),
  sortOrder: z.number().int().optional().default(0),
});

export const galleryItemSchema = z.object({
  title: cleanStr(2, 200),
  category: cleanStr(2, 150),
  categoryId: z.string().nullable().optional(),
  image: cleanStr(1, 1500),
  imagePublicId: cleanStr(0, 300).nullable().optional(),
  mediaType: z.enum(['image', 'video']).optional().default('image'),
  description: cleanStr(0, 2000).optional().default(''),
  featured: z.boolean().optional().default(false),
  isSample: z.boolean().optional().default(true),
});

export const projectSchema = z.object({
  title: cleanStr(2, 200),
  category: cleanStr(2, 150),
  status: cleanStr(2, 60).optional().default('Completed'),
  location: cleanStr(2, 200),
  area: cleanStr(0, 120).optional().default(''),
  timeline: cleanStr(0, 120).optional().default(''),
  image: cleanStr(1, 1500),
  imagePublicId: cleanStr(0, 300).nullable().optional(),
  description: cleanStr(0, 4000).optional().default(''),
  gallery: z.array(cleanStr(1, 1500)).optional().default([]),
  scope: z.array(cleanStr(1, 300)).optional().default([]),
  featured: z.boolean().optional().default(false),
  isSample: z.boolean().optional().default(true),
});

export const testimonialSchema = z.object({
  name: cleanStr(2, 150),
  role: cleanStr(1, 120).optional().default('Homeowner'),
  projectType: cleanStr(0, 200).optional().default(''),
  rating: z.number().int().min(1).max(5).optional().default(5),
  dateLabel: cleanStr(0, 100).optional(),
  date: cleanStr(0, 100).optional(),
  comment: cleanStr(5, 2500),
  avatar: cleanStr(0, 1500).optional().default(''),
  avatarPublicId: cleanStr(0, 300).nullable().optional(),
  isDemoPlaceholder: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
});

export const bannerSchema = z.object({
  id: z.string().optional(),
  title: cleanStr(2, 250),
  subtitle: cleanStr(0, 300).optional().default(''),
  badge: cleanStr(0, 150).optional().default(''),
  description: cleanStr(0, 1000).optional().default(''),
  imageUrl: cleanStr(0, 1500).optional(),
  image: cleanStr(0, 1500).optional(),
  imagePublicId: cleanStr(0, 300).nullable().optional(),
  primaryButtonText: cleanStr(0, 100).optional(),
  ctaText: cleanStr(0, 100).optional(),
  primaryButtonLink: cleanStr(0, 300).optional(),
  ctaLink: cleanStr(0, 300).optional(),
  secondaryButtonText: cleanStr(0, 100).optional(),
  secondaryCtaText: cleanStr(0, 100).optional(),
  secondaryButtonLink: cleanStr(0, 300).optional(),
  secondaryCtaLink: cleanStr(0, 300).optional(),
  sortOrder: z.number().int().optional().default(0),
  active: z.boolean().optional().default(true),
});

export const teamMemberSchema = z.object({
  name: cleanStr(2, 150),
  role: cleanStr(2, 150),
  experience: cleanStr(0, 150).optional().default(''),
  image: cleanStr(0, 1500).optional().default(''),
  imagePublicId: cleanStr(0, 300).nullable().optional(),
  bio: cleanStr(0, 2000).optional().default(''),
  active: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

export const companyInfoSchema = z.object({
  name: cleanStr(2, 150),
  tagline: cleanStr(2, 250),
  siteUrl: cleanStr(0, 300).optional().default('https://mnl-group-customer-website.vercel.app'),
  shortDescription: cleanStr(0, 1500).optional().default(''),
  about: cleanStr(0, 4000).optional().default(''),
  mission: cleanStr(0, 2000).optional().default(''),
  vision: cleanStr(0, 2000).optional().default(''),
  commitment: cleanStr(0, 2000).optional().default(''),
  phone: cleanStr(5, 40),
  altPhone: cleanStr(0, 40).optional().default(''),
  phoneAlt: cleanStr(0, 40).optional(),
  whatsapp: cleanStr(5, 40),
  whatsappMessage: cleanStr(0, 500).optional().default(''),
  email: cleanStr(3, 180).pipe(z.string().email()),
  supportEmail: cleanStr(0, 180).optional().default(''),
  address: cleanStr(2, 400),
  city: cleanStr(0, 100).optional().default('Lucknow'),
  state: cleanStr(0, 100).optional().default('Uttar Pradesh'),
  country: cleanStr(0, 100).optional().default('India'),
  workingHours: cleanStr(0, 200).optional().default(''),
  licenseNumber: cleanStr(0, 200).optional().default(''),
  license: cleanStr(0, 200).optional(),
});

export function validateBody(schema) {
  return (req, _res, next) => {
    try {
      req.validatedBody = schema.parse(req.body);
      next();
    } catch (err) {
      next(err);
    }
  };
}
