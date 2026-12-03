import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';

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
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to read local JSON data fallback if DB connection is offline
const getFallbackData = (filename) => {
  try {
    const filePath = path.resolve(__dirname, '../data', filename);
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch (e) {
    console.error(`Failed to read fallback data ${filename}:`, e.message);
  }
  return null;
};

const isDbConnected = () => mongoose.connection.readyState === 1;

// 1. Solutions
router.get('/solutions', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Solution.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('solutions.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Services / Provisions
router.get('/services', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Service.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('provisions.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Process Steps
router.get('/process', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await ProcessStep.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('processSteps.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Industries
router.get('/industries', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Industry.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('industries.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Industry Sectors
router.get('/industry-sectors', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await IndustrySector.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('industrySectors.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Tech Categories & Tech Stack
router.get('/tech-stack', async (req, res) => {
  try {
    let categories = [];
    if (isDbConnected()) {
      categories = await TechCategory.find({}).lean();
    }
    if (!categories || !categories.length) {
      categories = getFallbackData('techCategories.json') || [];
    }
    const stack = getFallbackData('techStack.json') || [];
    res.json({ categories, stack });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Why Pillars
router.get('/why-pillars', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await WhyPillar.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('whyPillars.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 8. Projects / Portfolio
router.get('/projects', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Project.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('projects.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 9. Team Members
router.get('/team', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await TeamMember.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('teamMembers.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 10. Insights Articles
router.get('/insights', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await InsightArticle.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('insightsArticles.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/insights/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    if (isDbConnected()) {
      const article = await InsightArticle.findOne({ slug }).lean();
      if (article) return res.json(article);
    }
    const fallbackArticles = getFallbackData('insightsArticles.json') || [];
    const article = fallbackArticles.find((a) => a.slug === slug);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json(article);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 11. Leaders
router.get('/leaders', async (req, res) => {
  try {
    let leadersList = [];
    if (isDbConnected()) {
      leadersList = await Leader.find({}).lean();
    }
    if (!leadersList || !leadersList.length) {
      leadersList = getFallbackData('allLeadersList.json') || [];
    }
    const detailed = getFallbackData('leadersDetailedData.json') || {};
    const tabs = getFallbackData('leadershipData.json') || {};
    res.json({ leaders: leadersList, detailed, tabs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/leaders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      const leader = await Leader.findOne({ id }).lean();
      if (leader) return res.json(leader);
    }
    const detailed = getFallbackData('leadersDetailedData.json') || {};
    if (detailed[id]) return res.json(detailed[id]);
    const all = getFallbackData('allLeadersList.json') || [];
    const found = all.find((l) => l.id === id);
    if (!found) return res.status(404).json({ error: 'Leader not found' });
    res.json(found);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 12. Capabilities & Products
router.get('/capabilities', async (req, res) => {
  try {
    let pillars = [];
    let spotlight = [];
    if (isDbConnected()) {
      pillars = await CapabilityPillar.find({}).lean();
      spotlight = await SpotlightProduct.find({}).lean();
    }
    if (!pillars || !pillars.length) {
      pillars = getFallbackData('capabilityPillars.json') || [];
    }
    if (!spotlight || !spotlight.length) {
      spotlight = getFallbackData('spotlightProducts.json') || [];
    }
    const howWeBuild = getFallbackData('howSkyWebBuilds.json') || [];
    const services = getFallbackData('capabilitiesServicesData.json') || {};
    res.json({ pillars, spotlight, howWeBuild, services });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/capabilities/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const services = getFallbackData('capabilitiesServicesData.json') || {};
    if (services[slug]) return res.json(services[slug]);

    if (isDbConnected()) {
      const pillar = await CapabilityPillar.findOne({ slug }).lean();
      if (pillar) return res.json(pillar);
    }
    const pillars = getFallbackData('capabilityPillars.json') || [];
    const found = pillars.find((p) => p.slug === slug || p.id === slug);
    if (!found) return res.status(404).json({ error: 'Capability not found' });
    res.json(found);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 13. Subpages Data
router.get('/subpage', async (req, res) => {
  try {
    const slug = req.query.slug;
    if (!slug) return res.status(400).json({ error: 'Missing slug parameter' });

    if (isDbConnected()) {
      const doc = await Subpage.findOne({ slug }).lean();
      if (doc && doc.data) return res.json(doc.data);
    }

    const subpages = getFallbackData('subpagesData.json') || {};
    if (subpages[slug]) return res.json(subpages[slug]);

    const capServices = getFallbackData('capabilitiesServicesData.json') || {};
    const bareSlug = slug.replace(/^capabilities\//, '');
    if (capServices[bareSlug]) return res.json(capServices[bareSlug]);

    res.status(404).json({ error: `Subpage not found: ${slug}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 14. Careers
router.get('/careers', async (req, res) => {
  try {
    if (isDbConnected()) {
      const data = await Career.find({}).lean();
      if (data && data.length) return res.json(data);
    }
    const fallback = getFallbackData('openRoles.json') || [];
    res.json(fallback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 15. Locations
router.get('/locations', (req, res) => {
  const locations = getFallbackData('locations.json') || [];
  res.json(locations);
});

// 16. Contact Form Submission
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and message.' });
    }

    let savedSubmission = null;
    if (isDbConnected()) {
      savedSubmission = await Contact.create({
        name,
        email,
        phone,
        company,
        message,
        source: req.body.source || 'contact-form',
      });
    }

    console.log(`📩 [Contact Form Submission] from ${name} (${email})`);
    res.status(201).json({
      success: true,
      message: 'Inquiry received successfully! Our team will contact you shortly.',
      id: savedSubmission?._id,
    });
  } catch (error) {
    console.error('Error saving contact submission:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 17. Master Site Data (Everything in one call for high-performance home caching)
router.get('/site-data', async (req, res) => {
  try {
    const [solutions, services, processSteps, industries, whyPillars, projects, team] = await Promise.all([
      isDbConnected() ? Solution.find({}).lean() : null,
      isDbConnected() ? Service.find({}).lean() : null,
      isDbConnected() ? ProcessStep.find({}).lean() : null,
      isDbConnected() ? Industry.find({}).lean() : null,
      isDbConnected() ? WhyPillar.find({}).lean() : null,
      isDbConnected() ? Project.find({}).lean() : null,
      isDbConnected() ? TeamMember.find({}).lean() : null,
    ]);

    res.json({
      solutions: solutions?.length ? solutions : (getFallbackData('solutions.json') || []),
      provisions: services?.length ? services : (getFallbackData('provisions.json') || []),
      processSteps: processSteps?.length ? processSteps : (getFallbackData('processSteps.json') || []),
      industries: industries?.length ? industries : (getFallbackData('industries.json') || []),
      whyPillars: whyPillars?.length ? whyPillars : (getFallbackData('whyPillars.json') || []),
      projects: projects?.length ? projects : (getFallbackData('projects.json') || []),
      teamMembers: team?.length ? team : (getFallbackData('teamMembers.json') || []),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 18. Served Markets
router.get('/markets', (req, res) => {
  const data = getFallbackData('globalServedMarkets.json') || [];
  res.json(data);
});

// 19. Client / Partner Logos
router.get('/logos', (req, res) => {
  const data = getFallbackData('trustedLogos.json') || [];
  res.json(data);
});

// 20. Testimonials
router.get('/testimonials', (req, res) => {
  const data = getFallbackData('featuredTestimonials.json') || [];
  res.json(data);
});

// 21. Confirmed Projects
router.get('/confirmed-projects', (req, res) => {
  const data = getFallbackData('confirmedProjects.json') || [];
  res.json(data);
});

// 22. Capabilities Technology Stack
router.get('/technology-stack', (req, res) => {
  const data = getFallbackData('technologyStack.json') || [];
  res.json(data);
});

// 23. Business Values
router.get('/business-values', (req, res) => {
  const data = getFallbackData('businessValues.json') || [];
  res.json(data);
});

// 24. Tech Stack Showcase Items
router.get('/tech-showcase', (req, res) => {
  const data = getFallbackData('technologiesData.json') || [];
  res.json(data);
});

export default router;
