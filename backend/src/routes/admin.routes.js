import { Router } from 'express';
import { prisma } from '../config/prisma.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { deleteFromCloudinary } from '../config/cloudinary.js';
import {
  serviceSchema,
  serviceCategorySchema,
  galleryCategorySchema,
  galleryItemSchema,
  projectSchema,
  testimonialSchema,
  bannerSchema,
  teamMemberSchema,
  companyInfoSchema,
  validateBody,
} from '../middleware/validate.js';

const router = Router();

// Protect every admin API route with real JWT authentication
router.use(requireAdminAuth);

function slugify(str = '') {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// ==========================================
// ADMIN BOOTSTRAP (ALL COLLECTIONS)
// ==========================================
router.get('/bootstrap', async (_req, res, next) => {
  try {
    const [
      company,
      settings,
      banners,
      serviceCategories,
      services,
      categories,
      gallery,
      projects,
      reviews,
      team,
      enquiries,
    ] = await Promise.all([
      prisma.companyInfo.findUnique({ where: { id: 'primary' } }),
      prisma.websiteSetting.findUnique({ where: { id: 'primary' } }),
      prisma.homepageBanner.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }),
      prisma.serviceCategory.findMany({ orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }] }),
      prisma.service.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
      prisma.galleryCategory.findMany({ orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }] }),
      prisma.galleryItem.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.project.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.testimonial.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.teamMember.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }),
      prisma.customerEnquiry.findMany({ orderBy: { createdAt: 'desc' } }),
    ]);

    res.json({
      success: true,
      data: {
        company,
        socialLinks: settings?.socialLinks || [],
        seo: settings?.seo || {},
        whyChooseUs: settings?.whyChooseUs || [],
        processSteps: settings?.processSteps || [],
        faqs: settings?.faqs || [],
        banners,
        serviceCategories,
        services: services.map((s) => ({ ...s, category: s.categoryName })),
        categories,
        gallery,
        projects,
        reviews: reviews.map((r) => ({ ...r, date: r.dateLabel })),
        team,
        enquiries: enquiries.map((e) => ({
          ...e,
          date: e.createdAt.toISOString().split('T')[0],
        })),
      },
    });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 1. SERVICES CRUD
// ==========================================
router.get('/services', async (_req, res, next) => {
  try {
    const list = await prisma.service.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
    res.json({ success: true, data: list.map((s) => ({ ...s, category: s.categoryName })) });
  } catch (err) {
    next(err);
  }
});

router.post('/services', validateBody(serviceSchema), async (req, res, next) => {
  try {
    const body = req.validatedBody;
    const categoryName = body.categoryName || body.category || 'Construction';
    const baseSlug = slugify(body.slug || body.title);
    const existingSlug = await prisma.service.findUnique({ where: { slug: baseSlug } });
    const finalSlug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const matchedCat = await prisma.serviceCategory.findFirst({
      where: {
        OR: [{ name: { equals: categoryName, mode: 'insensitive' } }, { code: body.categoryCode }],
      },
    });

    const created = await prisma.service.create({
      data: {
        title: body.title,
        slug: finalSlug,
        categoryCode: matchedCat?.code || body.categoryCode || 'A',
        categoryName: matchedCat?.name || categoryName,
        categoryId: body.categoryId || matchedCat?.id || null,
        icon: body.icon || 'Building2',
        tagline: body.tagline || '',
        shortDesc: body.shortDesc,
        fullDesc: body.fullDesc || body.shortDesc,
        features: body.features || [],
        deliverables: body.deliverables?.length ? body.deliverables : body.features || [],
        benefits: body.benefits || [],
        workingProcess: body.workingProcess || [],
        relatedServices: body.relatedServices || [],
        image: body.image || '',
        imagePublicId: body.imagePublicId || null,
        featured: Boolean(body.featured),
        isSample: body.isSample !== false,
        active: body.active !== false,
        sortOrder: body.sortOrder || 0,
      },
    });

    res.status(201).json({ success: true, data: { ...created, category: created.categoryName } });
  } catch (err) {
    next(err);
  }
});

router.put('/services/:id', validateBody(serviceSchema.partial()), async (req, res, next) => {
  try {
    const body = req.validatedBody;
    const categoryName = body.categoryName || body.category;

    const updateData = {
      ...(body.title !== undefined ? { title: body.title } : {}),
      ...(body.slug ? { slug: slugify(body.slug) } : {}),
      ...(body.categoryCode !== undefined ? { categoryCode: body.categoryCode } : {}),
      ...(categoryName !== undefined ? { categoryName } : {}),
      ...(body.categoryId !== undefined ? { categoryId: body.categoryId } : {}),
      ...(body.icon !== undefined ? { icon: body.icon } : {}),
      ...(body.tagline !== undefined ? { tagline: body.tagline } : {}),
      ...(body.shortDesc !== undefined ? { shortDesc: body.shortDesc } : {}),
      ...(body.fullDesc !== undefined ? { fullDesc: body.fullDesc } : {}),
      ...(body.features !== undefined ? { features: body.features } : {}),
      ...(body.deliverables !== undefined ? { deliverables: body.deliverables } : {}),
      ...(body.benefits !== undefined ? { benefits: body.benefits } : {}),
      ...(body.workingProcess !== undefined ? { workingProcess: body.workingProcess } : {}),
      ...(body.relatedServices !== undefined ? { relatedServices: body.relatedServices } : {}),
      ...(body.image !== undefined ? { image: body.image } : {}),
      ...(body.imagePublicId !== undefined ? { imagePublicId: body.imagePublicId } : {}),
      ...(body.featured !== undefined ? { featured: Boolean(body.featured) } : {}),
      ...(body.isSample !== undefined ? { isSample: Boolean(body.isSample) } : {}),
      ...(body.active !== undefined ? { active: Boolean(body.active) } : {}),
      ...(body.sortOrder !== undefined ? { sortOrder: body.sortOrder } : {}),
    };

    const updated = await prisma.service.update({
      where: { id: req.params.id },
      data: updateData,
    });

    res.json({ success: true, data: { ...updated, category: updated.categoryName } });
  } catch (err) {
    next(err);
  }
});

router.delete('/services/:id', async (req, res, next) => {
  try {
    const existing = await prisma.service.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }
    await prisma.service.delete({ where: { id: req.params.id } });
    if (existing.imagePublicId) {
      await deleteFromCloudinary(existing.imagePublicId).catch(() => {});
    }
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 2. MASTER SERVICE CATEGORIES CRUD (A–M)
// ==========================================
router.get('/service-categories', async (_req, res, next) => {
  try {
    const list = await prisma.serviceCategory.findMany({
      orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
    });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.post('/service-categories', validateBody(serviceCategorySchema), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const created = await prisma.serviceCategory.create({
      data: {
        code: b.code.toUpperCase(),
        name: b.name,
        title: b.title || b.name,
        slug: slugify(b.slug || b.name),
        icon: b.icon || 'Building2',
        shortDesc: b.shortDesc,
        longDesc: b.longDesc || '',
        image: b.image || '',
        imagePublicId: b.imagePublicId || null,
        subServices: b.subServices || [],
        sortOrder: b.sortOrder || 0,
        active: b.active !== false,
      },
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

router.put(
  '/service-categories/:id',
  validateBody(serviceCategorySchema.partial()),
  async (req, res, next) => {
    try {
      const b = req.validatedBody;
      const updated = await prisma.serviceCategory.update({
        where: { id: req.params.id },
        data: {
          ...(b.code !== undefined ? { code: b.code.toUpperCase() } : {}),
          ...(b.name !== undefined ? { name: b.name } : {}),
          ...(b.title !== undefined ? { title: b.title } : {}),
          ...(b.slug !== undefined ? { slug: slugify(b.slug) } : {}),
          ...(b.icon !== undefined ? { icon: b.icon } : {}),
          ...(b.shortDesc !== undefined ? { shortDesc: b.shortDesc } : {}),
          ...(b.longDesc !== undefined ? { longDesc: b.longDesc } : {}),
          ...(b.image !== undefined ? { image: b.image } : {}),
          ...(b.imagePublicId !== undefined ? { imagePublicId: b.imagePublicId } : {}),
          ...(b.subServices !== undefined ? { subServices: b.subServices } : {}),
          ...(b.sortOrder !== undefined ? { sortOrder: b.sortOrder } : {}),
          ...(b.active !== undefined ? { active: Boolean(b.active) } : {}),
        },
      });
      res.json({ success: true, data: updated });
    } catch (err) {
      next(err);
    }
  }
);

router.delete('/service-categories/:id', async (req, res, next) => {
  try {
    await prisma.serviceCategory.delete({ where: { id: req.params.id } });
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 3. GALLERY CATEGORIES CRUD
// ==========================================
router.get('/categories', async (_req, res, next) => {
  try {
    const list = await prisma.galleryCategory.findMany({
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.post('/categories', validateBody(galleryCategorySchema), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const created = await prisma.galleryCategory.create({
      data: {
        name: b.name,
        slug: slugify(b.slug || b.name),
        sortOrder: b.sortOrder || 0,
      },
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/categories/:id', validateBody(galleryCategorySchema.partial()), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const updated = await prisma.galleryCategory.update({
      where: { id: req.params.id },
      data: {
        ...(b.name !== undefined ? { name: b.name } : {}),
        ...(b.slug !== undefined ? { slug: slugify(b.slug) } : {}),
        ...(b.sortOrder !== undefined ? { sortOrder: b.sortOrder } : {}),
      },
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/categories/:id', async (req, res, next) => {
  try {
    await prisma.galleryCategory.delete({ where: { id: req.params.id } });
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 4. GALLERY ITEMS CRUD
// ==========================================
router.get('/gallery', async (_req, res, next) => {
  try {
    const list = await prisma.galleryItem.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.post('/gallery', validateBody(galleryItemSchema), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const matchedCat = await prisma.galleryCategory.findFirst({
      where: { name: { equals: b.category, mode: 'insensitive' } },
    });

    const created = await prisma.galleryItem.create({
      data: {
        title: b.title,
        category: matchedCat?.name || b.category,
        categoryId: b.categoryId || matchedCat?.id || null,
        image: b.image,
        imagePublicId: b.imagePublicId || null,
        mediaType: b.mediaType || 'image',
        description: b.description || '',
        featured: Boolean(b.featured),
        isSample: b.isSample !== false,
      },
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/gallery/:id', validateBody(galleryItemSchema.partial()), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const updated = await prisma.galleryItem.update({
      where: { id: req.params.id },
      data: {
        ...(b.title !== undefined ? { title: b.title } : {}),
        ...(b.category !== undefined ? { category: b.category } : {}),
        ...(b.categoryId !== undefined ? { categoryId: b.categoryId } : {}),
        ...(b.image !== undefined ? { image: b.image } : {}),
        ...(b.imagePublicId !== undefined ? { imagePublicId: b.imagePublicId } : {}),
        ...(b.mediaType !== undefined ? { mediaType: b.mediaType } : {}),
        ...(b.description !== undefined ? { description: b.description } : {}),
        ...(b.featured !== undefined ? { featured: Boolean(b.featured) } : {}),
        ...(b.isSample !== undefined ? { isSample: Boolean(b.isSample) } : {}),
      },
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/gallery/:id', async (req, res, next) => {
  try {
    const existing = await prisma.galleryItem.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Gallery item not found' });
    }
    await prisma.galleryItem.delete({ where: { id: req.params.id } });
    if (existing.imagePublicId) {
      await deleteFromCloudinary(existing.imagePublicId, existing.mediaType || 'image').catch(() => {});
    }
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 5. PROJECTS CRUD
// ==========================================
router.get('/projects', async (_req, res, next) => {
  try {
    const list = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.post('/projects', validateBody(projectSchema), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const created = await prisma.project.create({
      data: {
        title: b.title,
        category: b.category,
        status: b.status || 'Completed',
        location: b.location,
        area: b.area || '',
        timeline: b.timeline || '',
        image: b.image,
        imagePublicId: b.imagePublicId || null,
        description: b.description || '',
        gallery: b.gallery || [],
        scope: b.scope || [],
        featured: Boolean(b.featured),
        isSample: b.isSample !== false,
      },
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/projects/:id', validateBody(projectSchema.partial()), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const updated = await prisma.project.update({
      where: { id: req.params.id },
      data: {
        ...(b.title !== undefined ? { title: b.title } : {}),
        ...(b.category !== undefined ? { category: b.category } : {}),
        ...(b.status !== undefined ? { status: b.status } : {}),
        ...(b.location !== undefined ? { location: b.location } : {}),
        ...(b.area !== undefined ? { area: b.area } : {}),
        ...(b.timeline !== undefined ? { timeline: b.timeline } : {}),
        ...(b.image !== undefined ? { image: b.image } : {}),
        ...(b.imagePublicId !== undefined ? { imagePublicId: b.imagePublicId } : {}),
        ...(b.description !== undefined ? { description: b.description } : {}),
        ...(b.gallery !== undefined ? { gallery: b.gallery } : {}),
        ...(b.scope !== undefined ? { scope: b.scope } : {}),
        ...(b.featured !== undefined ? { featured: Boolean(b.featured) } : {}),
        ...(b.isSample !== undefined ? { isSample: Boolean(b.isSample) } : {}),
      },
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/projects/:id', async (req, res, next) => {
  try {
    const existing = await prisma.project.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }
    await prisma.project.delete({ where: { id: req.params.id } });
    if (existing.imagePublicId) {
      await deleteFromCloudinary(existing.imagePublicId).catch(() => {});
    }
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 6. CUSTOMER ENQUIRIES
// ==========================================
router.get('/enquiries', async (_req, res, next) => {
  try {
    const list = await prisma.customerEnquiry.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({
      success: true,
      data: list.map((e) => ({
        ...e,
        date: e.createdAt.toISOString().split('T')[0],
      })),
    });
  } catch (err) {
    next(err);
  }
});

router.patch('/enquiries/:id', async (req, res, next) => {
  try {
    const allowedStatuses = ['New', 'Contacted', 'In Discussion', 'Resolved'];
    const { status, notes } = req.body || {};
    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status value.' });
    }
    const updated = await prisma.customerEnquiry.update({
      where: { id: req.params.id },
      data: {
        ...(status ? { status } : {}),
        ...(notes !== undefined ? { notes: String(notes) } : {}),
      },
    });
    res.json({
      success: true,
      data: { ...updated, date: updated.createdAt.toISOString().split('T')[0] },
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/enquiries/:id', async (req, res, next) => {
  try {
    await prisma.customerEnquiry.delete({ where: { id: req.params.id } });
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 7. TESTIMONIALS / CUSTOMER REVIEWS CRUD
// ==========================================
router.get('/reviews', async (_req, res, next) => {
  try {
    const list = await prisma.testimonial.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ success: true, data: list.map((r) => ({ ...r, date: r.dateLabel })) });
  } catch (err) {
    next(err);
  }
});

router.post('/reviews', validateBody(testimonialSchema), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const created = await prisma.testimonial.create({
      data: {
        name: b.name,
        role: b.role || 'Homeowner',
        projectType: b.projectType || '',
        rating: b.rating || 5,
        dateLabel: b.dateLabel || b.date || 'Verified Client',
        comment: b.comment,
        avatar: b.avatar || '',
        avatarPublicId: b.avatarPublicId || null,
        isDemoPlaceholder: Boolean(b.isDemoPlaceholder),
        published: b.published !== false,
      },
    });
    res.status(201).json({ success: true, data: { ...created, date: created.dateLabel } });
  } catch (err) {
    next(err);
  }
});

router.put('/reviews/:id', validateBody(testimonialSchema.partial()), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const updated = await prisma.testimonial.update({
      where: { id: req.params.id },
      data: {
        ...(b.name !== undefined ? { name: b.name } : {}),
        ...(b.role !== undefined ? { role: b.role } : {}),
        ...(b.projectType !== undefined ? { projectType: b.projectType } : {}),
        ...(b.rating !== undefined ? { rating: b.rating } : {}),
        ...(b.dateLabel !== undefined || b.date !== undefined
          ? { dateLabel: b.dateLabel || b.date }
          : {}),
        ...(b.comment !== undefined ? { comment: b.comment } : {}),
        ...(b.avatar !== undefined ? { avatar: b.avatar } : {}),
        ...(b.avatarPublicId !== undefined ? { avatarPublicId: b.avatarPublicId } : {}),
        ...(b.isDemoPlaceholder !== undefined
          ? { isDemoPlaceholder: Boolean(b.isDemoPlaceholder) }
          : {}),
        ...(b.published !== undefined ? { published: Boolean(b.published) } : {}),
      },
    });
    res.json({ success: true, data: { ...updated, date: updated.dateLabel } });
  } catch (err) {
    next(err);
  }
});

router.delete('/reviews/:id', async (req, res, next) => {
  try {
    await prisma.testimonial.delete({ where: { id: req.params.id } });
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 8. TEAM MEMBERS CRUD
// ==========================================
router.get('/team', async (_req, res, next) => {
  try {
    const list = await prisma.teamMember.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.post('/team', validateBody(teamMemberSchema), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const created = await prisma.teamMember.create({
      data: {
        name: b.name,
        role: b.role,
        experience: b.experience || '',
        image: b.image || '',
        imagePublicId: b.imagePublicId || null,
        bio: b.bio || '',
        active: b.active !== false,
        sortOrder: b.sortOrder || 0,
      },
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/team/:id', validateBody(teamMemberSchema.partial()), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const updated = await prisma.teamMember.update({
      where: { id: req.params.id },
      data: {
        ...(b.name !== undefined ? { name: b.name } : {}),
        ...(b.role !== undefined ? { role: b.role } : {}),
        ...(b.experience !== undefined ? { experience: b.experience } : {}),
        ...(b.image !== undefined ? { image: b.image } : {}),
        ...(b.imagePublicId !== undefined ? { imagePublicId: b.imagePublicId } : {}),
        ...(b.bio !== undefined ? { bio: b.bio } : {}),
        ...(b.active !== undefined ? { active: Boolean(b.active) } : {}),
        ...(b.sortOrder !== undefined ? { sortOrder: b.sortOrder } : {}),
      },
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/team/:id', async (req, res, next) => {
  try {
    await prisma.teamMember.delete({ where: { id: req.params.id } });
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 9. HOMEPAGE BANNERS CRUD
// ==========================================
function normalizeBannerInput(b) {
  return {
    title: b.title,
    subtitle: b.subtitle || '',
    badge: b.badge || '',
    description: b.description || '',
    imageUrl: b.imageUrl || b.image || '',
    imagePublicId: b.imagePublicId || null,
    primaryButtonText: b.primaryButtonText || b.ctaText || 'Explore Services',
    primaryButtonLink: b.primaryButtonLink || b.ctaLink || '/services',
    secondaryButtonText: b.secondaryButtonText || b.secondaryCtaText || 'Contact Us',
    secondaryButtonLink: b.secondaryButtonLink || b.secondaryCtaLink || '/contact',
    sortOrder: b.sortOrder || 0,
    active: b.active !== false,
  };
}

router.get('/banners', async (_req, res, next) => {
  try {
    const list = await prisma.homepageBanner.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.post('/banners', validateBody(bannerSchema), async (req, res, next) => {
  try {
    const data = normalizeBannerInput(req.validatedBody);
    const created = await prisma.homepageBanner.create({ data });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

router.put('/banners/:id', validateBody(bannerSchema.partial()), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const updated = await prisma.homepageBanner.update({
      where: { id: req.params.id },
      data: {
        ...(b.title !== undefined ? { title: b.title } : {}),
        ...(b.subtitle !== undefined ? { subtitle: b.subtitle } : {}),
        ...(b.badge !== undefined ? { badge: b.badge } : {}),
        ...(b.description !== undefined ? { description: b.description } : {}),
        ...(b.imageUrl !== undefined || b.image !== undefined
          ? { imageUrl: b.imageUrl || b.image }
          : {}),
        ...(b.imagePublicId !== undefined ? { imagePublicId: b.imagePublicId } : {}),
        ...(b.primaryButtonText !== undefined || b.ctaText !== undefined
          ? { primaryButtonText: b.primaryButtonText || b.ctaText }
          : {}),
        ...(b.primaryButtonLink !== undefined || b.ctaLink !== undefined
          ? { primaryButtonLink: b.primaryButtonLink || b.ctaLink }
          : {}),
        ...(b.secondaryButtonText !== undefined || b.secondaryCtaText !== undefined
          ? { secondaryButtonText: b.secondaryButtonText || b.secondaryCtaText }
          : {}),
        ...(b.secondaryButtonLink !== undefined || b.secondaryCtaLink !== undefined
          ? { secondaryButtonLink: b.secondaryButtonLink || b.secondaryCtaLink }
          : {}),
        ...(b.sortOrder !== undefined ? { sortOrder: b.sortOrder } : {}),
        ...(b.active !== undefined ? { active: Boolean(b.active) } : {}),
      },
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

router.delete('/banners/:id', async (req, res, next) => {
  try {
    await prisma.homepageBanner.delete({ where: { id: req.params.id } });
    res.json({ success: true, data: { deletedId: req.params.id } });
  } catch (err) {
    next(err);
  }
});

// ==========================================
// 10. COMPANY INFO & WEBSITE SETTINGS
// ==========================================
router.get('/company', async (_req, res, next) => {
  try {
    const company = await prisma.companyInfo.findUnique({ where: { id: 'primary' } });
    res.json({ success: true, data: company });
  } catch (err) {
    next(err);
  }
});

router.put('/company', validateBody(companyInfoSchema.partial()), async (req, res, next) => {
  try {
    const b = req.validatedBody;
    const existing = await prisma.companyInfo.findUnique({ where: { id: 'primary' } });
    const data = {
      name: b.name ?? existing?.name ?? 'MNL GROUP',
      tagline: b.tagline ?? existing?.tagline ?? 'Building Dreams. Creating Futures.',
      siteUrl: b.siteUrl ?? existing?.siteUrl ?? 'https://mnl-group-customer-website.vercel.app',
      shortDescription: b.shortDescription ?? existing?.shortDescription ?? '',
      about: b.about ?? existing?.about ?? '',
      mission: b.mission ?? existing?.mission ?? '',
      vision: b.vision ?? existing?.vision ?? '',
      commitment: b.commitment ?? existing?.commitment ?? '',
      phone: b.phone ?? existing?.phone ?? '+91 76684 15684',
      altPhone: b.altPhone ?? b.phoneAlt ?? existing?.altPhone ?? '+91 83037 19864',
      whatsapp: b.whatsapp ?? existing?.whatsapp ?? '+91 83037 19864',
      whatsappMessage: b.whatsappMessage ?? existing?.whatsappMessage ?? '',
      email: b.email ?? existing?.email ?? 'amannishad6476@gmail.com',
      supportEmail: b.supportEmail ?? existing?.supportEmail ?? 'amannishad6476@gmail.com',
      address: b.address ?? existing?.address ?? 'Lucknow, Uttar Pradesh, India',
      city: b.city ?? existing?.city ?? 'Lucknow',
      state: b.state ?? existing?.state ?? 'Uttar Pradesh',
      country: b.country ?? existing?.country ?? 'India',
      workingHours: b.workingHours ?? existing?.workingHours ?? '',
      licenseNumber: b.licenseNumber ?? b.license ?? existing?.licenseNumber ?? '',
    };

    const saved = await prisma.companyInfo.upsert({
      where: { id: 'primary' },
      update: data,
      create: { id: 'primary', ...data },
    });
    res.json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
});

router.get('/settings', async (_req, res, next) => {
  try {
    const settings = await prisma.websiteSetting.findUnique({ where: { id: 'primary' } });
    res.json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
});

router.put('/social-links', async (req, res, next) => {
  try {
    const payload = req.body;
    const existing = await prisma.websiteSetting.findUnique({ where: { id: 'primary' } });
    const currentList = Array.isArray(existing?.socialLinks) ? existing.socialLinks : [];

    let updatedLinks;
    if (Array.isArray(payload)) {
      updatedLinks = payload;
    } else if (payload && typeof payload === 'object') {
      const iconNames = {
        facebook: { name: 'Facebook', icon: 'Facebook' },
        instagram: { name: 'Instagram', icon: 'Instagram' },
        linkedin: { name: 'LinkedIn', icon: 'Linkedin' },
        youtube: { name: 'YouTube', icon: 'Youtube' },
        twitter: { name: 'X (Twitter)', icon: 'Twitter' },
      };
      updatedLinks = Object.entries(iconNames).map(([key, meta]) => {
        const prev = currentList.find((i) => i.id === key);
        const url = payload[key] !== undefined ? String(payload[key]).trim() : prev?.url || '';
        return {
          id: key,
          name: meta.name,
          icon: meta.icon,
          ...(prev?.handle ? { handle: prev.handle } : {}),
          url,
          active: Boolean(url),
        };
      });
    } else {
      return res.status(400).json({ success: false, error: 'Invalid social links payload.' });
    }

    const saved = await prisma.websiteSetting.upsert({
      where: { id: 'primary' },
      update: { socialLinks: updatedLinks },
      create: { id: 'primary', socialLinks: updatedLinks },
    });
    res.json({ success: true, data: saved.socialLinks });
  } catch (err) {
    next(err);
  }
});

router.put('/seo', async (req, res, next) => {
  try {
    const b = req.body || {};
    const existing = await prisma.websiteSetting.findUnique({ where: { id: 'primary' } });
    const prevSeo = existing?.seo || {};

    const updatedSeo = {
      ...prevSeo,
      ...b,
      metaTitle: b.metaTitle || b.title || prevSeo.metaTitle || '',
      metaDescription: b.metaDescription || b.description || prevSeo.metaDescription || '',
      title: b.title || b.metaTitle || prevSeo.title || '',
      description: b.description || b.metaDescription || prevSeo.description || '',
    };

    const saved = await prisma.websiteSetting.upsert({
      where: { id: 'primary' },
      update: { seo: updatedSeo },
      create: { id: 'primary', seo: updatedSeo },
    });
    res.json({ success: true, data: saved.seo });
  } catch (err) {
    next(err);
  }
});

export default router;
