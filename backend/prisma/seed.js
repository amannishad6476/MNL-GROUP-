import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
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
} from './seedData.js';

const prisma = new PrismaClient();

async function seedAdminUser() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@mnlgroup.com').trim().toLowerCase();
  const adminName = (process.env.ADMIN_NAME || 'Aman Saxsena').trim();
  const rawPassword = process.env.ADMIN_PASSWORD;

  if (!rawPassword) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('ADMIN_PASSWORD environment variable is required to seed the admin account in production.');
    }
    console.warn(
      '[seed] ADMIN_PASSWORD not set in .env; skipping initial admin user creation. Set ADMIN_PASSWORD in backend/.env and re-run seed to create the admin login.'
    );
    return;
  }

  const passwordHash = await bcrypt.hash(rawPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: adminName, passwordHash },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'Super Administrator',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    },
  });
  console.log(`[seed] Admin user ready: ${adminEmail}`);
}

async function main() {
  console.log('[seed] Starting MNL GROUP database seed...');

  await seedAdminUser();

  await prisma.companyInfo.upsert({
    where: { id: 'primary' },
    update: {},
    create: {
      id: 'primary',
      name: initialCompanyInfo.name,
      tagline: initialCompanyInfo.tagline,
      siteUrl: initialCompanyInfo.siteUrl,
      shortDescription: initialCompanyInfo.shortDescription,
      about: initialCompanyInfo.about,
      mission: initialCompanyInfo.mission,
      vision: initialCompanyInfo.vision,
      commitment: initialCompanyInfo.commitment,
      phone: initialCompanyInfo.phone,
      altPhone: initialCompanyInfo.altPhone || '',
      whatsapp: initialCompanyInfo.whatsapp,
      whatsappMessage: initialCompanyInfo.whatsappMessage || '',
      email: initialCompanyInfo.email,
      supportEmail: initialCompanyInfo.supportEmail || '',
      address: initialCompanyInfo.address,
      city: initialCompanyInfo.city || 'Lucknow',
      state: initialCompanyInfo.state || 'Uttar Pradesh',
      country: initialCompanyInfo.country || 'India',
      workingHours: initialCompanyInfo.workingHours,
      licenseNumber: initialCompanyInfo.licenseNumber || '',
    },
  });

  await prisma.websiteSetting.upsert({
    where: { id: 'primary' },
    update: {},
    create: {
      id: 'primary',
      socialLinks: initialSocialLinks,
      seo: initialSeo,
      whyChooseUs: initialWhyChooseUs,
      processSteps: initialProcessSteps,
      faqs: initialFaqs,
    },
  });

  for (let i = 0; i < initialBanners.length; i++) {
    const b = initialBanners[i];
    await prisma.homepageBanner.upsert({
      where: { id: b.id },
      update: {},
      create: {
        id: b.id,
        title: b.title,
        subtitle: b.subtitle || '',
        badge: b.badge || '',
        description: b.description || '',
        imageUrl: b.imageUrl,
        primaryButtonText: b.primaryButtonText || 'Explore Services',
        primaryButtonLink: b.primaryButtonLink || '/services',
        secondaryButtonText: b.secondaryButtonText || 'Contact Us',
        secondaryButtonLink: b.secondaryButtonLink || '/contact',
        sortOrder: i,
        active: b.active !== false,
      },
    });
  }

  const categoryIdMap = {};
  for (let i = 0; i < initialServiceCategories.length; i++) {
    const cat = initialServiceCategories[i];
    const saved = await prisma.serviceCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        id: cat.id,
        code: cat.code,
        name: cat.name,
        title: cat.title,
        slug: cat.slug,
        icon: cat.icon || 'Building2',
        shortDesc: cat.shortDesc,
        longDesc: cat.longDesc || '',
        image: cat.image || '',
        subServices: cat.subServices || [],
        sortOrder: i,
        active: true,
      },
    });
    categoryIdMap[cat.id] = saved.id;
    categoryIdMap[cat.name] = saved.id;
  }

  for (let i = 0; i < initialServices.length; i++) {
    const s = initialServices[i];
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        id: s.id,
        title: s.title,
        slug: s.slug,
        categoryCode: s.categoryCode || 'A',
        categoryName: s.categoryName,
        categoryId: categoryIdMap[s.categoryId] || categoryIdMap[s.categoryName] || null,
        icon: s.icon || 'Building2',
        tagline: s.tagline || '',
        shortDesc: s.shortDesc,
        fullDesc: s.fullDesc || '',
        features: s.features || [],
        deliverables: s.deliverables || [],
        benefits: s.benefits || [],
        workingProcess: s.workingProcess || [],
        relatedServices: s.relatedServices || [],
        image: s.image || '',
        featured: Boolean(s.featured),
        isSample: s.isSample !== false,
        active: true,
        sortOrder: i,
      },
    });
  }

  const galleryCatIdMap = {};
  for (let i = 0; i < initialCategories.length; i++) {
    const gc = initialCategories[i];
    const saved = await prisma.galleryCategory.upsert({
      where: { slug: gc.slug },
      update: {},
      create: {
        id: gc.id,
        name: gc.name,
        slug: gc.slug,
        sortOrder: i,
      },
    });
    galleryCatIdMap[gc.name] = saved.id;
  }

  for (const item of initialGallery) {
    await prisma.galleryItem.upsert({
      where: { id: item.id },
      update: {},
      create: {
        id: item.id,
        title: item.title,
        category: item.category,
        categoryId: galleryCatIdMap[item.category] || null,
        image: item.image,
        mediaType: 'image',
        description: item.description || '',
        featured: Boolean(item.featured),
        isSample: item.isSample !== false,
      },
    });
  }

  for (const p of initialProjects) {
    await prisma.project.upsert({
      where: { id: p.id },
      update: {},
      create: {
        id: p.id,
        title: p.title,
        category: p.category,
        status: p.status || 'Completed',
        location: p.location,
        area: p.area || '',
        timeline: p.timeline || '',
        image: p.image,
        description: p.description || '',
        gallery: p.gallery || [],
        scope: p.scope || [],
        featured: Boolean(p.featured),
        isSample: p.isSample !== false,
      },
    });
  }

  for (const r of initialReviews) {
    await prisma.testimonial.upsert({
      where: { id: r.id },
      update: {},
      create: {
        id: r.id,
        name: r.name,
        role: r.role || 'Homeowner',
        projectType: r.projectType || '',
        rating: r.rating || 5,
        dateLabel: r.date || 'Verified Client',
        comment: r.comment,
        avatar: r.avatar || '',
        isDemoPlaceholder: Boolean(r.isDemoPlaceholder),
        published: r.published !== false,
      },
    });
  }

  for (let i = 0; i < initialTeam.length; i++) {
    const t = initialTeam[i];
    await prisma.teamMember.upsert({
      where: { id: t.id },
      update: {},
      create: {
        id: t.id,
        name: t.name,
        role: t.role,
        experience: t.experience || '',
        image: t.image || '',
        bio: t.bio || '',
        active: true,
        sortOrder: i,
      },
    });
  }

  console.log('[seed] MNL GROUP baseline database seed completed.');
}

main()
  .catch((err) => {
    console.error('[seed] Failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
