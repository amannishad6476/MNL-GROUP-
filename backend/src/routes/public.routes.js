import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { prisma } from '../config/prisma.js';
import { enquiryCreateSchema, validateBody } from '../middleware/validate.js';

const router = Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many enquiry submissions from this IP. Please try again later.',
  },
});

router.get('/site-data', async (_req, res, next) => {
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
    ] = await Promise.all([
      prisma.companyInfo.findUnique({ where: { id: 'primary' } }),
      prisma.websiteSetting.findUnique({ where: { id: 'primary' } }),
      prisma.homepageBanner.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      }),
      prisma.serviceCategory.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
      }),
      prisma.service.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      }),
      prisma.galleryCategory.findMany({
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      }),
      prisma.galleryItem.findMany({
        orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      }),
      prisma.project.findMany({
        orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      }),
      prisma.testimonial.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.teamMember.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      }),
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
        services,
        categories,
        gallery,
        projects,
        reviews: reviews.map((r) => ({ ...r, date: r.dateLabel })),
        team,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/services', async (_req, res, next) => {
  try {
    const services = await prisma.service.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
    res.json({ success: true, data: services });
  } catch (err) {
    next(err);
  }
});

router.get('/services/:slug', async (req, res, next) => {
  try {
    const service = await prisma.service.findUnique({
      where: { slug: req.params.slug },
    });
    if (!service || !service.active) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }
    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
});

router.get('/service-categories', async (_req, res, next) => {
  try {
    const list = await prisma.serviceCategory.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: 'asc' }, { code: 'asc' }],
    });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

router.get('/gallery', async (_req, res, next) => {
  try {
    const gallery = await prisma.galleryItem.findMany({
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
    });
    res.json({ success: true, data: gallery });
  } catch (err) {
    next(err);
  }
});

router.get('/categories', async (_req, res, next) => {
  try {
    const categories = await prisma.galleryCategory.findMany({
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
});

router.get('/projects', async (_req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
    });
    res.json({ success: true, data: projects });
  } catch (err) {
    next(err);
  }
});

router.get('/reviews', async (_req, res, next) => {
  try {
    const reviews = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      success: true,
      data: reviews.map((r) => ({ ...r, date: r.dateLabel })),
    });
  } catch (err) {
    next(err);
  }
});

router.get('/team', async (_req, res, next) => {
  try {
    const team = await prisma.teamMember.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
    res.json({ success: true, data: team });
  } catch (err) {
    next(err);
  }
});

router.get('/banners', async (_req, res, next) => {
  try {
    const banners = await prisma.homepageBanner.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
    res.json({ success: true, data: banners });
  } catch (err) {
    next(err);
  }
});

router.get('/company', async (_req, res, next) => {
  try {
    const company = await prisma.companyInfo.findUnique({ where: { id: 'primary' } });
    res.json({ success: true, data: company });
  } catch (err) {
    next(err);
  }
});

router.post(
  '/enquiries',
  enquiryLimiter,
  validateBody(enquiryCreateSchema),
  async (req, res, next) => {
    try {
      const body = req.validatedBody;
      const serviceList =
        body.services && body.services.length > 0
          ? body.services
          : body.selectedServices && body.selectedServices.length > 0
            ? body.selectedServices
            : body.service
              ? [body.service]
              : [];

      const primaryService = body.service || serviceList.join(', ') || 'General Consultation';

      const created = await prisma.customerEnquiry.create({
        data: {
          name: body.name,
          phone: body.phone,
          email: body.email || '',
          location: body.location || '',
          service: primaryService,
          services: serviceList,
          type: body.type || (serviceList.length > 1 ? 'Multi-Service Package' : 'General Enquiry'),
          message: body.message || body.description || '',
          attachmentName: body.attachmentName || null,
          status: 'New',
        },
      });

      res.status(201).json({
        success: true,
        data: {
          ...created,
          date: created.createdAt.toISOString().split('T')[0],
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
