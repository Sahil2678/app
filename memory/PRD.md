# Aashish Business Consultant Website PRD

## Original Problem Statement
Build a modern, professional, and trustworthy business consulting website for "Aashish Business Consultant (आशीष बिजनेस कंसलटेंट)" in Patna, Bihar.

## Business Details
- **Name:** Aashish Business Consultant | आशीष बिजनेस कंसलटेंट
- **Phone:** +91 73250 08880
- **Rating:** 4.7★ (42+ Reviews)
- **Address:** Pillar No-37, Near Devi Asthan Mandir, Yadavchak, Babadham, Patna, Bihar – 804453
- **Hours:** Mon - Sat: 9:00 AM - 6:30 PM

## User Personas
1. **Small Business Owners** - Seeking business consulting and growth strategies
2. **Entrepreneurs/Startups** - Looking for startup guidance and mentorship
3. **Local Bihar Businesses** - Need government registration and compliance support
4. **Hindi-speaking Clients** - Require bilingual content (Hindi/English)

## Core Requirements
- Clean, professional design with light theme (white/blue/gray)
- Fully responsive (mobile, tablet, desktop)
- Hindi + English language support with toggle
- Contact form with database storage
- Dynamic reviews system with admin approval
- WhatsApp integration
- Floating Call Now button
- Admin panel for managing inquiries and reviews

## What's Been Implemented (Feb 2025)

### Frontend
- [x] Header with navigation, language toggle, and Call Now CTA
- [x] Hero section with split layout, trust badges, stats
- [x] About Us section with experience highlights
- [x] Services section (Business Consulting, Startup Guidance, Financial Planning, Govt Registration)
- [x] Dynamic Reviews section with submission form
- [x] Contact section with form, map, business info
- [x] Footer with links and social media
- [x] Floating WhatsApp and Call buttons
- [x] Full Hindi/English language toggle support
- [x] Mobile responsive design

### Backend
- [x] Contact inquiry submission API (POST /api/inquiries)
- [x] Review submission API (POST /api/reviews)
- [x] Reviews listing API (GET /api/reviews)
- [x] Admin authentication (POST /api/admin/login)
- [x] Admin stats dashboard (GET /api/admin/stats)
- [x] Inquiry management (PATCH, DELETE)
- [x] Review approval system (PATCH, DELETE)

### Admin Panel
- [x] Login page with password authentication
- [x] Dashboard with stats cards
- [x] Inquiries management (view, mark read, delete)
- [x] Reviews management (approve, reject, delete)

## Tech Stack
- **Frontend:** React, Tailwind CSS, Shadcn/UI, Lucide React icons
- **Backend:** FastAPI, Motor (MongoDB async)
- **Database:** MongoDB
- **Fonts:** Playfair Display (headings), Inter + Noto Sans Devanagari (body/Hindi)

## Prioritized Backlog

### P0 (Done)
- All core features implemented

### P1 (Future Enhancements)
- Email notifications for new inquiries
- SMS notifications via Twilio
- Review photos/attachments
- Google Business Profile integration

### P2 (Nice to Have)
- Blog/Articles section
- Service booking calendar
- Client portal
- Analytics dashboard

## Admin Access
- URL: /admin
- Default Password: aashish2024

## Next Tasks
1. Configure real Google Maps embed with exact coordinates
2. Add email notifications for new inquiries
3. Implement Google Analytics tracking
4. Add meta tags for local SEO
5. Consider adding testimonial videos
