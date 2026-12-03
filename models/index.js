import mongoose from 'mongoose';

const baseOptions = { strict: false, timestamps: true };

// 1. Solution
const SolutionSchema = new mongoose.Schema({
  id: String,
  title: String,
  desc: String,
  details: String,
  features: [String],
}, baseOptions);

// 2. Service / Provision
const ServiceSchema = new mongoose.Schema({
  id: String,
  number: String,
  title: String,
  desc: String,
  details: String,
  image: String,
  href: String,
  highlights: [String],
  features: [String],
}, baseOptions);

// 3. Process Step
const ProcessStepSchema = new mongoose.Schema({
  step: String,
  title: String,
  desc: String,
  details: String,
  deliverables: [String],
}, baseOptions);

// 4. Industry
const IndustrySchema = new mongoose.Schema({
  id: String,
  name: String,
  desc: String,
  details: String,
  useCases: [String],
}, baseOptions);

// 5. Industry Sector
const IndustrySectorSchema = new mongoose.Schema({
  slug: String,
  title: String,
  icon: String,
  badge: String,
  desc: String,
  metrics: String,
}, baseOptions);

// 6. Tech Category
const TechCategorySchema = new mongoose.Schema({
  category: String,
  desc: String,
  technologies: [String],
}, baseOptions);

// 7. Why Pillar
const WhyPillarSchema = new mongoose.Schema({
  number: String,
  title: String,
  desc: String,
  details: String,
  stat: String,
  statLabel: String,
}, baseOptions);

// 8. Project / Portfolio
const ProjectSchema = new mongoose.Schema({
  id: String,
  title: String,
  category: String,
  desc: String,
  tags: [String],
  metrics: [String],
  impact: String,
  href: String,
  image: String,
}, baseOptions);

// 9. Team Member
const TeamMemberSchema = new mongoose.Schema({
  name: String,
  role: String,
  location: String,
  image: String,
  linkedin: String,
  twitter: String,
  email: String,
  bio: String,
  focus: [String],
}, baseOptions);

// 10. Insight Article
const InsightArticleSchema = new mongoose.Schema({
  slug: String,
  title: String,
  category: String,
  date: String,
  readTime: String,
  author: Object,
  excerpt: String,
  content: mongoose.Schema.Types.Mixed,
}, baseOptions);

// 11. Leader
const LeaderSchema = new mongoose.Schema({
  id: String,
  name: String,
  role: String,
  location: String,
  image: String,
  linkedin: String,
  twitter: String,
  email: String,
  bio: String,
  focus: [String],
}, baseOptions);

// 12. Capability Pillar
const CapabilityPillarSchema = new mongoose.Schema({
  slug: String,
  title: String,
  subtitle: String,
  summary: String,
}, baseOptions);

// 13. Spotlight Product
const SpotlightProductSchema = new mongoose.Schema({
  title: String,
  desc: String,
  tags: [String],
  metrics: String,
}, baseOptions);

// 14. Subpage
const SubpageSchema = new mongoose.Schema({
  slug: String,
  title: String,
  subtitle: String,
  heroHeadline: String,
  data: mongoose.Schema.Types.Mixed,
}, baseOptions);

// 15. Career / Open Role
const CareerSchema = new mongoose.Schema({
  title: String,
  department: String,
  location: String,
  type: String,
  experience: String,
  desc: String,
}, baseOptions);

// 16. Contact Submission
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: String,
  message: { type: String, required: true },
  source: { type: String, default: 'contact-page' },
  createdAt: { type: Date, default: Date.now },
});

export const Solution = mongoose.models.Solution || mongoose.model('Solution', SolutionSchema);
export const Service = mongoose.models.Service || mongoose.model('Service', ServiceSchema);
export const ProcessStep = mongoose.models.ProcessStep || mongoose.model('ProcessStep', ProcessStepSchema);
export const Industry = mongoose.models.Industry || mongoose.model('Industry', IndustrySchema);
export const IndustrySector = mongoose.models.IndustrySector || mongoose.model('IndustrySector', IndustrySectorSchema);
export const TechCategory = mongoose.models.TechCategory || mongoose.model('TechCategory', TechCategorySchema);
export const WhyPillar = mongoose.models.WhyPillar || mongoose.model('WhyPillar', WhyPillarSchema);
export const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
export const TeamMember = mongoose.models.TeamMember || mongoose.model('TeamMember', TeamMemberSchema);
export const InsightArticle = mongoose.models.InsightArticle || mongoose.model('InsightArticle', InsightArticleSchema);
export const Leader = mongoose.models.Leader || mongoose.model('Leader', LeaderSchema);
export const CapabilityPillar = mongoose.models.CapabilityPillar || mongoose.model('CapabilityPillar', CapabilityPillarSchema);
export const SpotlightProduct = mongoose.models.SpotlightProduct || mongoose.model('SpotlightProduct', SpotlightProductSchema);
export const Subpage = mongoose.models.Subpage || mongoose.model('Subpage', SubpageSchema);
export const Career = mongoose.models.Career || mongoose.model('Career', CareerSchema);
export const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);
