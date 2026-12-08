require('dotenv').config();
const express = require('express'), cors = require('cors'), mongoose = require('mongoose');
const { Blog, Guide, Enquiry } = require('./models');
const seed = require('./seed');

const app = express();
app.use(cors(), express.json());
const AUTHOR = process.env.AUTHOR_NAME || 'Student Name';
const wrap = (f) => (q, s, n) => f(q, s).catch(n);
const str = (v) => String(v || '').trim();

app.get('/api/health', (q, s) => s.json({ ok: true }));
app.get('/api/guide', wrap(async (q, s) => s.json(await Guide.findOne().lean())));

app.get('/api/blogs', wrap(async (q, s) => {
  const t = str(q.query.q), rx = new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  const f = t ? { $or: ['title', 'excerpt', 'keywords'].map((k) => ({ [k]: rx })) } : {};
  s.json((await Blog.find(f).sort('order').select('-body').lean()).map((b) => ({ ...b, author: AUTHOR })));
}));

app.get('/api/blogs/:slug', wrap(async (q, s) => {
  const b = await Blog.findOne({ slug: str(q.params.slug) }).lean();
  b ? s.json({ ...b, author: AUTHOR }) : s.status(404).json({ message: 'Blog not found' });
}));

app.post('/api/enquiries', wrap(async (q, s) => {
  const name = str(q.body.name), email = str(q.body.email).toLowerCase(), course = str(q.body.course);
  let phone = str(q.body.phone).replace(/\D/g, '');
  if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);
  if (name.length < 2) return s.status(400).json({ message: 'Please enter your name' });
  if (!/^\S+@\S+\.\S+$/.test(email)) return s.status(400).json({ message: 'Please enter a valid email' });
  if (!/^[6-9]\d{9}$/.test(phone)) return s.status(400).json({ message: 'Please enter a valid 10-digit phone number' });
  if (!course) return s.status(400).json({ message: 'Please select a course' });
  await Enquiry.create({ name, email, phone, course });
  s.status(201).json({ message: 'Thank you! Our team will contact you soon.' });
}));

// view saved enquiries: send header  x-admin-key: <ADMIN_KEY from .env>
app.get('/api/enquiries', wrap(async (q, s) => {
  if (!process.env.ADMIN_KEY || q.get('x-admin-key') !== process.env.ADMIN_KEY) return s.status(401).json({ message: 'Admin key required' });
  s.json(await Enquiry.find().sort('-createdAt').lean());
}));

app.use((q, s) => s.status(404).json({ message: 'Not found' }));
app.use((e, q, s, n) => { console.error(e); s.status(500).json({ message: 'Server error' }); });

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('MongoDB connected');
  if (!(await Blog.estimatedDocumentCount())) await seed();
  app.listen(process.env.PORT || 5000, () => console.log('API on http://localhost:' + (process.env.PORT || 5000)));
}).catch((e) => { console.error('MongoDB error:', e.message); process.exit(1); });
