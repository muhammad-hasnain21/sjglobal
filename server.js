const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// ─── In-memory data store (replace with MongoDB/MySQL in production) ──────────
let contacts = [];
let blogPosts = [
  {
    id: 1,
    title: "Why Your Business Needs a Professional Website in 2025",
    excerpt: "In today's digital-first world, a polished web presence isn't optional — it's your storefront, your pitch, and your first impression all at once.",
    category: "Web Design",
    date: "2025-05-10",
    author: "SJ Global Team",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80"
  },
  {
    id: 2,
    title: "Video Editing Trends That Will Dominate in 2025",
    excerpt: "From cinematic color grading to AI-assisted cuts, here's what's shaping video content this year and how to stay ahead.",
    category: "Video Editing",
    date: "2025-04-22",
    author: "SJ Global Team",
    image: "https://images.unsplash.com/photo-1574717024453-354056aaa6f8?w=600&q=80"
  },
  {
    id: 3,
    title: "SEO in 2025: What Still Works and What Doesn't",
    excerpt: "Search algorithms keep evolving. We break down the strategies that still drive real organic traffic versus the ones you should drop.",
    category: "SEO",
    date: "2025-03-30",
    author: "SJ Global Team",
    image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=600&q=80"
  }
];

let portfolioItems = [
  { id: 1, title: "E-Commerce Platform", category: "Web Development", client: "RetailCo", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", description: "Full-stack e-commerce solution with payment gateway, inventory management, and real-time analytics." },
  { id: 2, title: "Brand Identity Film", category: "Video Editing", client: "StartupXYZ", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&q=80", description: "Cinematic brand film with custom motion graphics and professional color grading." },
  { id: 3, title: "Agency Landing Page", category: "Web Design", client: "CreativeHub", image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80", description: "Conversion-optimized landing page with interactive animations and A/B tested layouts." },
  { id: 4, title: "SEO Campaign", category: "SEO", client: "LocalBiz", image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&q=80", description: "Tripled organic traffic in 6 months through technical SEO, content strategy, and link building." },
  { id: 5, title: "Logo & Visual Identity", category: "Graphic Design", client: "FoodChain", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80", description: "Complete brand identity including logo, color system, typography, and brand guidelines." },
  { id: 6, title: "SaaS Dashboard", category: "Web Development", client: "TechFlow", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80", description: "React-based analytics dashboard with real-time data visualization and role-based access." }
];

// ─── ROUTES ───────────────────────────────────────────────────────────────────

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, service, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
  }
  const entry = { id: Date.now(), name, email, service: service || 'General', message, date: new Date().toISOString() };
  contacts.push(entry);
  console.log('New contact:', entry);
  res.json({ success: true, message: "Thank you! We'll get back to you within 24 hours." });
});

// Get all contacts (admin)
app.get('/api/admin/contacts', (req, res) => {
  res.json({ success: true, data: contacts });
});

// Get portfolio
app.get('/api/portfolio', (req, res) => {
  const { category } = req.query;
  const filtered = category && category !== 'All'
    ? portfolioItems.filter(p => p.category === category)
    : portfolioItems;
  res.json({ success: true, data: filtered });
});

// Get blog posts
app.get('/api/blog', (req, res) => {
  res.json({ success: true, data: blogPosts });
});

// Get single blog post
app.get('/api/blog/:id', (req, res) => {
  const post = blogPosts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ success: false, error: 'Post not found' });
  res.json({ success: true, data: post });
});

// Admin: Add blog post
app.post('/api/admin/blog', (req, res) => {
  const { title, excerpt, category, author, image } = req.body;
  if (!title || !excerpt) return res.status(400).json({ success: false, error: 'Title and excerpt required.' });
  const post = { id: Date.now(), title, excerpt, category: category || 'General', author: author || 'SJ Global Team', date: new Date().toISOString().split('T')[0], image: image || '' };
  blogPosts.unshift(post);
  res.json({ success: true, data: post });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ SJ Global Services backend running on http://localhost:${PORT}`);
});

module.exports = app;
