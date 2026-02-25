# Story 1.1 Implementation Guide — Landing Page

**Status:** Frontend + Backend Implementation Complete ✅

---

## 📁 Project Structure

```
src/
├── components/
│   ├── atoms/          # Basic UI components (Button, Text, Heading, Countdown)
│   ├── molecules/      # Combined atoms (LeadForm)
│   └── organisms/      # Complex sections (Hero, Problem, Solution, FAQ, Pricing)
├── pages/
│   └── LandingPage.tsx # Main landing page component
└── api/
    ├── handlers/       # API route handlers (leads.ts, webhooks.ts)
    ├── services/       # Business logic (email, analytics)
    ├── utils/          # Utilities (validation, sanitization)
    ├── db/
    │   ├── index.ts    # Database connection pool
    │   └── migrations/  # SQL schema migrations
    └── server.ts       # Express.js server entry point
```

---

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install react@18 react-dom@18 typescript
npm install express cors helmet express-rate-limit pg stripe @sendgrid/mail
npm install @google-analytics/data
npm install -D @types/express @types/node tailwindcss
```

### 2. Configure Environment Variables

Copy template to `.env.local`:

```bash
# Frontend
VITE_API_URL=http://localhost:3001

# Backend
PORT=3001
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ar_course_db

# Stripe Keys (from dashboard.stripe.com)
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# SendGrid (from sendgrid.com)
SENDGRID_API_KEY=SG....

# Google Analytics 4
GA4_MEASUREMENT_ID=G-...

# App URLs
APP_URL=http://localhost:3000
WHATSAPP_NUMBER=+55119876-5432
```

### 3. Setup PostgreSQL Database

```bash
# Create database
createdb ar_course_db

# Run migrations
psql ar_course_db < src/api/db/migrations/001_initial_schema.sql
```

### 4. Start Development Servers

**Frontend (Port 3000):**
```bash
npm run dev:frontend
```

**Backend (Port 3001):**
```bash
npm run dev:backend
```

---

## 📊 Component Hierarchy

```
<LandingPage>
  ├── <HeroSection>         # Hero + Countdown + Form
  ├── <ProblemSection>      # Problem validation
  ├── <SolutionSection>     # Solution + Instructor card
  ├── <CurriculumPreview>   # Benefits grid
  ├── <TestimonialCarousel> # Video testimonials + Stats
  ├── <FAQSection>          # Accordion
  ├── <PricingCTA>          # Final CTA + Pricing
  └── <Footer>              # Links + Trust badges
```

---

## 🔌 API Endpoints

### Lead Submission
```
POST /api/leads
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "João Silva",
  "whatsapp": "+55 (11) 98765-4321",
  "variant": "A" // A/B test variant
}

Response:
{
  "success": true,
  "leadId": "uuid",
  "checkoutUrl": "https://checkout.stripe.com/..."
}
```

### Stripe Webhooks
```
POST /api/webhooks/stripe
X-Stripe-Signature: signature

Events:
- checkout.session.completed    → Updates lead status to 'converted'
- payment_intent.succeeded      → Logs successful payment
- charge.failed                 → Updates lead status to 'payment_failed'
```

---

## 📐 Database Schema

### leads table
- `id` (UUID) - Primary key
- `email` (VARCHAR 255, UNIQUE) - Lead email
- `name` (VARCHAR 255) - Lead name
- `whatsapp` (VARCHAR 20) - WhatsApp number
- `variant` (VARCHAR 50) - A/B test variant
- `status` - 'pending' | 'converted' | 'payment_failed' | 'refunded'
- `stripe_session_id` - Stripe checkout session ID
- `created_at` - Timestamp

### conversions table
- Links completed purchases to leads
- Tracks amount and currency
- Used for revenue analysis

### analytics_events table
- Tracks all user interactions
- Stores event names and data
- Used for Lighthouse/GA4 integration

---

## 🎨 Tailwind CSS Configuration

Design tokens configured in `tailwind.config.js`:

```javascript
colors: {
  primary: '#EF4444',      // Red (CTAs, urgency)
  success: '#10B981',      // Green (checkmarks)
  text: {
    primary: '#1F2937',    // Dark gray
    secondary: '#6B7280',  // Medium gray
  },
  accent: '#2563EB',       // Blue (links, hovers)
}
```

---

## ✅ Testing Checklist

- [ ] Form validation works (email, name, WhatsApp)
- [ ] Countdown timer updates every second
- [ ] Hero section responsive (mobile/tablet/desktop)
- [ ] Stripe checkout integration works
- [ ] Webhook signature verification passes
- [ ] Welcome email sends after conversion
- [ ] Analytics events fire correctly
- [ ] A/B variants track properly
- [ ] Rate limiting prevents spam
- [ ] Database queries log successfully

---

## 🚀 Next Steps (Post-Implementation)

1. **Phase 6 - SEO & Performance**
   - Implement meta tags and schema.org markup
   - Optimize Core Web Vitals (target: 90+ Lighthouse)
   - Add sitemap.xml and robots.txt

2. **Phase 7 - A/B Testing**
   - Create 3 headline variants
   - Set up Google Analytics conversion tracking
   - Monitor CTR, conversion rate, CAC

3. **Phase 8 - QA & Validation**
   - Test all form submissions end-to-end
   - Verify email delivery
   - Test mobile responsiveness
   - Security audit (OWASP)

4. **Deployment**
   - Frontend → Vercel
   - Backend → Railway
   - Database → Railway PostgreSQL

---

## 🔐 Security Notes

- ✅ HTTPS enforced
- ✅ CSRF token validation
- ✅ Input sanitization (HTML escape)
- ✅ Rate limiting on endpoints
- ✅ Stripe PCI-DSS compliance
- ✅ Environment variables for secrets
- ✅ Stripe webhook signature verification
- ✅ Content Security Policy headers (via Helmet)

---

**Prepared by:** Dex (Frontend + Backend Developer)
**Date:** 2026-02-25
**Status:** Ready for Testing (Phase 6 - SEO & Performance)
