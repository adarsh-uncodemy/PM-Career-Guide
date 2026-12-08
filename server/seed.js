require('dotenv').config();
const mongoose = require('mongoose');
const { Blog, Guide } = require('./models');

const guide = {
  hero: { title: 'Project Management Certificate vs Degree', accent: 'Career Guide',
    text: 'Confused between a Project Management Certificate and a Degree? Discover the key differences, career opportunities, salary insights and the best courses to boost your career in project management.' },
  intro: "Project Management is one of the fastest-growing career fields across the world. Whether you choose a certificate or a degree, both can help you build a successful career. But which one is right for you? Let's explore the difference in detail.",
  comparison: [
    { basis: 'Fees', icon: 'coins', cert: '₹20,000 – ₹1,00,000 (approx.)', degree: '₹50,000 – ₹2,50,000 (approx.)' },
    { basis: 'Duration', icon: 'clock', cert: '3 – 6 Months', degree: '1 – 2 Years' },
    { basis: 'Focus', icon: 'target', cert: 'Specific Skills (e.g. PgMP, Scrum)', degree: 'In-Depth Knowledge' },
    { basis: 'Career Opportunities', icon: 'briefcase', cert: 'Better for Skill-Based Roles', degree: 'Wider Career Scope' },
  ],
  careers: [
    { title: 'Project Manager', text: 'Lead projects and drive business success.', icon: 'user' },
    { title: 'Scrum Master', text: 'Manage agile teams and improve delivery.', icon: 'gear' },
    { title: 'Program Manager', text: 'Oversee multiple projects and strategies.', icon: 'chart' },
  ],
  salary: { text: 'Your earnings can grow significantly with the right skills and certification.',
    items: [['Project Manager', '₹8L – ₹20L PA'], ['Scrum Master', '₹10L – ₹25L PA'], ['Program Manager', '₹15L – ₹35L PA']] },
  courses: [
    { badge: 'Popular', tone: 'orange', name: 'PgMP Course', desc: 'Get certified in Program Management with PgMP Training.', logo: 'PgMP', link: 'pgmp' },
    { badge: 'Trending', tone: 'green', name: 'Scrum Master Course', desc: 'Master Scrum methodology and boost your career.', logo: 'Scrum Master', link: 'scrum' },
  ],
  enquiryCourses: ['PgMP Course', 'Scrum Master Course', 'Digital Marketing Course', 'SEO Course'],
};

const blogs = [
  { slug: 'project-management-certificate-vs-degree', title: 'Project Management Certificate vs Degree', emoji: '🎓', mins: 6,
    excerpt: 'Which is right for you: a short certificate or a full degree? Compare fees, duration, focus and careers.',
    keywords: ['graduate certificate in project management', 'master of project management', 'project management degree online'],
    body: ['A project management certificate is a short, skill-focused programme, usually completed in 3 to 6 months. It suits people who want to learn specific skills such as PgMP or Scrum and move into a role faster.',
      'A degree takes 1 to 2 years and gives in-depth knowledge of planning, budgeting, leadership and strategy. It suits learners who want a wider career scope and are ready to invest more time and money.',
      'On cost, certificates are roughly ₹20,000 to ₹1,00,000 and degrees roughly ₹50,000 to ₹2,50,000. If you are comparing a graduate certificate in project management with a master of project management, look at duration, fees and the roles each one leads to.',
      'Not sure which one fits? Start with a certificate to enter the field quickly, and add a degree later if you need a wider career scope.'] },
  { slug: 'project-management-career-roadmap', title: 'Project Management Career Roadmap', emoji: '🗺️', mins: 5,
    excerpt: 'A simple step-by-step path from project coordinator to program manager.',
    keywords: ['project coordinator jobs', 'project management jobs', 'project engineer jobs'],
    body: ['Step 1: Learn the basics of planning, scheduling, budgeting and communication. These are the foundation of every project management role.',
      'Step 2: Start in an entry role such as project coordinator or project engineer. Project coordinator and project engineer jobs are common starting points and let you learn on real projects.',
      'Step 3: Add a certification such as Scrum Master or PgMP to prove your skills and move into project manager roles.',
      'Step 4: Grow into program manager roles, where you oversee multiple projects and strategies.'] },
  { slug: 'project-manager-salary-in-india', title: 'Project Manager Salary in India', emoji: '💰', mins: 4,
    excerpt: 'Salary ranges for project managers, scrum masters and program managers.',
    keywords: ['project engineer salary', 'project management jobs'],
    body: ['Earnings in project management can grow significantly with the right skills and certification.',
      'Approximate yearly salary ranges: Project Manager ₹8L – ₹20L PA, Scrum Master ₹10L – ₹25L PA and Program Manager ₹15L – ₹35L PA.',
      'Your skills, certification and experience decide where you land in the range. Roles such as project engineer and project coordinator are good entry points before moving up.'] },
  { slug: 'how-to-become-a-scrum-master', title: 'How to Become a Scrum Master', emoji: '🔄', mins: 5,
    excerpt: 'What a Scrum Master does and the steps to become one.',
    keywords: ['scrum master course', 'project management jobs'],
    body: ['A Scrum Master manages agile teams and improves delivery. The role is about removing blockers and helping the team follow Scrum methodology.',
      'To get started, learn Scrum methodology, practise it on small team projects, and earn a Scrum Master certification.',
      'A Scrum Master earns roughly ₹10L – ₹25L PA. The Scrum Master Course at Uncodemy is a good place to begin.'] },
  { slug: 'online-project-management-degree', title: 'Online Project Management Degree', emoji: '💻', mins: 5,
    excerpt: 'Thinking about a master of project management online? Know what to check first.',
    keywords: ['masters in project management online', 'master of project management online', 'online project management degree', 'project management degree online'],
    body: ['Many learners search for a master of project management online or a masters in project management online because it fits around work and study.',
      'Before you choose an online project management degree, check the duration (usually 1 to 2 years), the total fees, the flexibility of classes and what roles it prepares you for.',
      'If you want faster, skill-based results, compare it with a certificate such as PgMP or Scrum Master, which takes about 3 to 6 months.'] },
].map((b, i) => ({ ...b, order: i + 1 }));

async function seed() {
  await Promise.all([Guide.deleteMany({}), Blog.deleteMany({})]);
  await Guide.create(guide); await Blog.insertMany(blogs);
  console.log('Seeded guide + ' + blogs.length + ' blogs');
}
module.exports = seed;
if (require.main === module) mongoose.connect(process.env.MONGO_URI).then(seed).then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
