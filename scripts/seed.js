import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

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
} from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootEnvPath = path.resolve(__dirname, '../.env');

dotenv.config({ path: rootEnvPath });

const readDataJson = (filename) => {
  const filePath = path.resolve(__dirname, '../data', filename);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
  return null;
};

export const seedDatabase = async ({ exitProcess = false } = {}) => {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGODB_URI_FALLBACK;

  if (!mongoUri) {
    console.error('❌ [Seed Error] No MONGODB_URI found in environment variables.');
    if (exitProcess) process.exit(1);
    return;
  }

  try {
    if (mongoose.connection.readyState === 0) {
      const sanitizedUri = mongoUri.replace(/:([^:@]{3,})@/, ':****@');
      console.log(`Connecting to MongoDB (${sanitizedUri}) for seeding...`);
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 6000 });
    }
    console.log(`🌿 Connected to database: ${mongoose.connection.name || 'MongoDB'}`);

    console.log('Clearing existing collections and indexes...');
    const collections = [
      'solutions',
      'services',
      'processsteps',
      'industries',
      'industrysectors',
      'techcategories',
      'whypillars',
      'projects',
      'teammembers',
      'insightarticles',
      'leaders',
      'capabilitypillars',
      'spotlightproducts',
      'subpages',
      'careers',
    ];
    for (const name of collections) {
      try {
        await mongoose.connection.collection(name).drop();
      } catch (e) {
        // collection did not exist
      }
    }

    // 1. Solutions
    const solutions = readDataJson('solutions.json') || [];
    if (solutions.length) await Solution.insertMany(solutions);

    // 2. Services / Provisions
    const provisions = readDataJson('provisions.json') || [];
    if (provisions.length) await Service.insertMany(provisions);

    // 3. Process Steps
    const processSteps = readDataJson('processSteps.json') || [];
    if (processSteps.length) await ProcessStep.insertMany(processSteps);

    // 4. Industries
    const industries = readDataJson('industries.json') || [];
    if (industries.length) await Industry.insertMany(industries);

    // 5. Industry Sectors
    const industrySectors = readDataJson('industrySectors.json') || [];
    if (industrySectors.length) await IndustrySector.insertMany(industrySectors);

    // 6. Tech Categories
    const techCategories = readDataJson('techCategories.json') || [];
    if (techCategories.length) await TechCategory.insertMany(techCategories);

    // 7. Why Pillars
    const whyPillars = readDataJson('whyPillars.json') || [];
    if (whyPillars.length) await WhyPillar.insertMany(whyPillars);

    // 8. Projects
    const projects = readDataJson('projects.json') || [];
    if (projects.length) await Project.insertMany(projects);

    // 9. Team Members
    const teamMembers = readDataJson('teamMembers.json') || [];
    if (teamMembers.length) await TeamMember.insertMany(teamMembers);

    // 10. Insight Articles
    const insights = readDataJson('insightsArticles.json') || [];
    if (insights.length) await InsightArticle.insertMany(insights);

    // 11. Leaders (allLeadersList & detailed)
    const leaders = readDataJson('allLeadersList.json') || [];
    if (leaders.length) await Leader.insertMany(leaders);

    // 12. Capability Pillars
    const capabilityPillars = readDataJson('capabilityPillars.json') || [];
    if (capabilityPillars.length) await CapabilityPillar.insertMany(capabilityPillars);

    // 13. Spotlight Products
    const spotlightProducts = readDataJson('spotlightProducts.json') || [];
    if (spotlightProducts.length) await SpotlightProduct.insertMany(spotlightProducts);

    // 14. Subpages & Capability Services (keyed by slug)
    const subpagesObj = readDataJson('subpagesData.json') || {};
    const capServicesObj = readDataJson('capabilitiesServicesData.json') || {};

    const subpageDocs = [];
    for (const [slug, data] of Object.entries(subpagesObj)) {
      subpageDocs.push({
        slug,
        title: data.title || '',
        subtitle: data.subtitle || '',
        heroHeadline: data.heroHeadline || '',
        data,
      });
    }
    for (const [slug, data] of Object.entries(capServicesObj)) {
      // Avoid duplicate slug if already in subpageDocs
      if (!subpageDocs.some(d => d.slug === slug || d.slug === `capabilities/${slug}`)) {
        subpageDocs.push({
          slug,
          title: data.title || '',
          subtitle: data.subtitle || data.heroSubtitle || '',
          heroHeadline: data.heroHeadline || '',
          data,
        });
      }
    }
    if (subpageDocs.length) await Subpage.insertMany(subpageDocs);

    // 15. Careers
    const careers = readDataJson('openRoles.json') || [];
    if (careers.length) await Career.insertMany(careers);

    console.log('✅ [Database Seed Complete] Successfully seeded collections:');
    console.log(`   - Solutions: ${solutions.length}`);
    console.log(`   - Services: ${provisions.length}`);
    console.log(`   - Process Steps: ${processSteps.length}`);
    console.log(`   - Industries: ${industries.length}`);
    console.log(`   - Industry Sectors: ${industrySectors.length}`);
    console.log(`   - Tech Categories: ${techCategories.length}`);
    console.log(`   - Why Pillars: ${whyPillars.length}`);
    console.log(`   - Projects: ${projects.length}`);
    console.log(`   - Team Members: ${teamMembers.length}`);
    console.log(`   - Insight Articles: ${insights.length}`);
    console.log(`   - Leaders: ${leaders.length}`);
    console.log(`   - Capability Pillars: ${capabilityPillars.length}`);
    console.log(`   - Spotlight Products: ${spotlightProducts.length}`);
    console.log(`   - Subpages & Services: ${subpageDocs.length}`);
    console.log(`   - Careers: ${careers.length}`);

    if (exitProcess) {
      await mongoose.disconnect();
      process.exit(0);
    }
  } catch (error) {
    console.error('❌ [Seed Error]:', error.message);
    console.log('💡 Tip: Please check that your MONGODB_URI in backend/.env is pointing to a live Atlas cluster or running local MongoDB instance.');
    if (exitProcess) process.exit(1);
    throw error;
  }
};

// If run directly from CLI
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedDatabase({ exitProcess: true });
}
