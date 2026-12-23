import express from 'express';
import pool, { dbConfig } from '../config/db.js';
import {
  getAllProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';
import {
  getAllServices,
  createService,
  updateService,
  deleteService
} from '../controllers/serviceController.js';
import {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry
} from '../controllers/enquiryController.js';
import { getAllCategories } from '../controllers/categoryController.js';
import { getAnalytics, trackAnalyticsEvent, login } from '../controllers/analyticsController.js';
import {
  getAllHeroSlides,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide
} from '../controllers/heroController.js';
import {
  getShopCategories,
  createShopCategory,
  updateShopCategory,
  deleteShopCategory,
  getShopProducts,
  createShopProduct,
  updateShopProduct,
  deleteShopProduct
} from '../controllers/shopController.js';

const router = express.Router();

// Hero Slides
router.get('/hero-slides', getAllHeroSlides);
router.post('/hero-slides', createHeroSlide);
router.put('/hero-slides/:id', updateHeroSlide);
router.delete('/hero-slides/:id', deleteHeroSlide);

// Shop Categories & Products
router.get('/shop/categories', getShopCategories);
router.post('/shop/categories', createShopCategory);
router.put('/shop/categories/:id', updateShopCategory);
router.delete('/shop/categories/:id', deleteShopCategory);

router.get('/shop/products', getShopProducts);
router.post('/shop/products', createShopProduct);
router.put('/shop/products/:id', updateShopProduct);
router.delete('/shop/products/:id', deleteShopProduct);

// Projects
router.get('/projects', getAllProjects);
router.get('/projects/:slug', getProjectBySlug);
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

// Categories
router.get('/categories', getAllCategories);

// Services
router.get('/services', getAllServices);
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Enquiries (Consultation & Shop Orders)
router.post('/enquiries', createEnquiry);
router.get('/enquiries', getAllEnquiries);
router.patch('/enquiries/:id', updateEnquiryStatus);
router.delete('/enquiries/:id', deleteEnquiry);

// Analytics & Auth
router.get('/analytics', getAnalytics);
router.post('/analytics/track', trackAnalyticsEvent);
router.post('/auth/login', login);

// Health check
router.get('/health', async (req, res) => {
  let dbConnected = false;
  let dbError = null;
  try {
    await pool.query('SELECT 1');
    dbConnected = true;
  } catch (err) {
    dbError = err.message;
  }

  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'The Artihc Studio API',
    database: dbConfig.database,
    dbConnected,
    ...(dbError ? { dbError } : {})
  });
});

export default router;
