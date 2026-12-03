import express from 'express';
import { adminAuth } from '../middleware/auth.js';
import {
  Solution,
  Service,
  ProcessStep,
  Industry,
  IndustrySector,
  TechCategory,
  WhyPillar,
  Project,
  TeamMember,
  InsightArticle,
  Leader,
  CapabilityPillar,
  SpotlightProduct,
  Subpage,
  Career,
  Contact,
} from '../models/index.js';

const router = express.Router();

// Apply admin authentication to all routes below
router.use(adminAuth);

// ==========================================
// 1. Dashboard Overview / Analytics Stats
// ==========================================
router.get('/stats', async (req, res) => {
  try {
    const [
      insightsCount,
      projectsCount,
      servicesCount,
      solutionsCount,
      careersCount,
      leadersCount,
      inquiriesCount,
      newInquiriesCount,
    ] = await Promise.all([
      InsightArticle.countDocuments(),
      Project.countDocuments(),
      Service.countDocuments(),
      Solution.countDocuments(),
      Career.countDocuments(),
      Leader.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: { $ne: 'read' } }),
    ]);

    const recentInquiries = await Contact.find({}).sort({ createdAt: -1 }).limit(5).lean();
    const recentInsights = await InsightArticle.find({}).sort({ createdAt: -1 }).limit(5).lean();

    res.json({
      success: true,
      stats: {
        insights: insightsCount,
        projects: projectsCount,
        services: servicesCount,
        solutions: solutionsCount,
        careers: careersCount,
        leaders: leadersCount,
        inquiries: inquiriesCount,
        newInquiries: newInquiriesCount,
      },
      recentInquiries,
      recentInsights,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Generic helper for model CRUD
const createCrudEndpoints = (prefix, Model, idField = '_id') => {
  // GET all
  router.get(`/${prefix}`, async (req, res) => {
    try {
      const items = await Model.find({}).sort({ createdAt: -1 }).lean();
      res.json(items);
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // GET single
  router.get(`/${prefix}/:id`, async (req, res) => {
    try {
      const query = req.params.id.match(/^[0-9a-fA-F]{24}$/)
        ? { _id: req.params.id }
        : { [idField]: req.params.id };
      const item = await Model.findOne(query).lean();
      if (!item) return res.status(404).json({ success: false, error: 'Item not found' });
      res.json(item);
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // CREATE
  router.post(`/${prefix}`, async (req, res) => {
    try {
      const newItem = new Model(req.body);
      await newItem.save();
      res.status(201).json({ success: true, data: newItem });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // UPDATE
  router.put(`/${prefix}/:id`, async (req, res) => {
    try {
      const query = req.params.id.match(/^[0-9a-fA-F]{24}$/)
        ? { _id: req.params.id }
        : { [idField]: req.params.id };
      const updated = await Model.findOneAndUpdate(query, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) return res.status(404).json({ success: false, error: 'Item not found' });
      res.json({ success: true, data: updated });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  });

  // DELETE
  router.delete(`/${prefix}/:id`, async (req, res) => {
    try {
      const query = req.params.id.match(/^[0-9a-fA-F]{24}$/)
        ? { _id: req.params.id }
        : { [idField]: req.params.id };
      const deleted = await Model.findOneAndDelete(query);
      if (!deleted) return res.status(404).json({ success: false, error: 'Item not found' });
      res.json({ success: true, message: 'Item deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  });
};

// Mount CRUD for each collection
createCrudEndpoints('insights', InsightArticle, 'slug');
createCrudEndpoints('projects', Project, 'id');
createCrudEndpoints('services', Service, 'id');
createCrudEndpoints('solutions', Solution, 'id');
createCrudEndpoints('careers', Career, '_id');
createCrudEndpoints('leaders', Leader, 'id');
createCrudEndpoints('team', TeamMember, '_id');
createCrudEndpoints('process', ProcessStep, 'step');
createCrudEndpoints('industries', Industry, 'id');
createCrudEndpoints('capability-pillars', CapabilityPillar, 'slug');
createCrudEndpoints('subpages', Subpage, 'slug');

// ==========================================
// Inquiries (Contacts) Management
// ==========================================
router.get('/inquiries', async (req, res) => {
  try {
    const list = await Contact.find({}).sort({ createdAt: -1 }).lean();
    res.json(list);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.patch('/inquiries/:id', async (req, res) => {
  try {
    const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Inquiry not found' });
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

router.delete('/inquiries/:id', async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, error: 'Inquiry not found' });
    res.json({ success: true, message: 'Inquiry deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
