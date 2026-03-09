# AI Website Builder with Built-in CMS

## Product Vision

**"Build with AI. Edit without code. Own everything."**

Modern AI-powered website builder that combines:

- Lovable-style chat interface
- Built-in CMS for non-technical editing
- No vendor lock-in (export & self-host)

---

## Problem & Solution

### Problem

| Tool                | Issue                               |
| ------------------- | ----------------------------------- |
| **Lovable**         | No CMS - clients can't edit content |
| **WordPress**       | Outdated tech, slow, complex        |
| **Wix/Squarespace** | Lock-in, can't export, limited      |
| **Webflow**         | Expensive, learning curve           |

### Solution

```
AI builds modern React site
    +
Auto-generated CMS
    +
Client edits without code
    +
Full ownership (export anytime)
```

---

## Target Users

### Primary

1. **Small Business Owners**
   - Restaurant, salon, clinic, shop
   - Need website, can't code
   - Want to edit content themselves
   - Budget: $20-80/month

2. **Freelancers & Small Agencies**
   - Build sites for clients
   - Need fast delivery
   - Want client self-service
   - Budget: $50-200/month

### Secondary

3. **Startups**
   - Need landing page fast
   - Modern tech preferred
   - May need to scale
   - Budget: $30-100/month

---

## Core Features

### 1. AI Chat Builder

```
┌─────────────────────────────────────────────────────┐
│  💬 Chat Interface                                  │
│                                                     │
│  You: "Build me a restaurant website with          │
│        online reservations and a menu page"        │
│                                                     │
│  AI: I'll create:                                  │
│      ✅ Homepage with hero & about section         │
│      ✅ Menu page with categories                  │
│      ✅ Reservation system with form               │
│      ✅ Contact page with map                      │
│                                                     │
│      Building now...                               │
│                                                     │
│  [============================] 85%                │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Capabilities:**

- Natural language understanding
- Context memory (remembers previous messages)
- Multi-step task execution
- Error recovery & suggestions

### 2. Real-time Visual Preview

```
┌─────────────────────────────────────────────────────┐
│  ┌─────────────┐  ┌───────────────────────────────┐│
│  │             │  │  👁️ Live Preview              ││
│  │  💬 Chat    │  │                               ││
│  │             │  │  ┌─────────────────────────┐  ││
│  │  "change    │  │  │                         │  ││
│  │  button     │  │  │   ┌─────────────┐       │  ││
│  │  to blue"   │  │  │   │  RESERVE    │ ← 🔄  │  ││
│  │             │  │  │   └─────────────┘       │  ││
│  │             │  │  │                         │  ││
│  │  ⚡ 0.5s    │  │  └─────────────────────────┘  ││
│  │             │  │                               ││
│  └─────────────┘  └───────────────────────────────┘│
└─────────────────────────────────────────────────────┘

Changes appear instantly via WebSocket connection
```

### 3. Visual + AI Hybrid Editor

```
Two ways to edit:

Option A: Chat
"Make the header background darker"

Option B: Click
[Click on header] → [Color picker] → [Select color]

Both work together seamlessly
```

### 4. Built-in CMS

Auto-generated admin panel based on site content:

```
┌─────────────────────────────────────────────────────┐
│  🔧 Admin Dashboard (/admin)                        │
│                                                     │
│  ┌──────────────────┬───────────────────────────┐  │
│  │                  │                           │  │
│  │  📄 Pages        │  🍕 Menu Items            │  │
│  │  ├── Home        │                           │  │
│  │  ├── Menu        │  ┌─────┬───────┬──────┐  │  │
│  │  ├── About       │  │Name │ Price │ Edit │  │  │
│  │  └── Contact     │  ├─────┼───────┼──────┤  │  │
│  │                  │  │Pizza│ $12   │  ✏️  │  │  │
│  │  📅 Reservations │  │Pasta│ $10   │  ✏️  │  │  │
│  │  └── 5 pending   │  │Salad│ $8    │  ✏️  │  │  │
│  │                  │  └─────┴───────┴──────┘  │  │
│  │  ⚙️ Settings     │                           │  │
│  │  ├── Site Name   │  [+ Add Menu Item]        │  │
│  │  ├── Logo        │                           │  │
│  │  └── Contact     │                           │  │
│  │                  │                           │  │
│  └──────────────────┴───────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

**CMS Features:**

- Auto-generated from AI-built content
- User-friendly interface (no code)
- Media library
- Form submissions
- User roles (admin, editor)

### 5. Brand Memory

```
First time:
┌─────────────────────────────────────────────────────┐
│  🎨 Brand Profile                                   │
│                                                     │
│  Colors:      [Primary: #2563EB] [Secondary: #F59E0B]│
│  Typography:  [Headings: Inter] [Body: Inter]       │
│  Style:       ○ Modern ● Minimal ○ Classic ○ Bold  │
│  Industry:    [Restaurant ▼]                        │
│                                                     │
│  [Save Brand Profile]                               │
└─────────────────────────────────────────────────────┘

Forever after:
AI automatically uses your brand colors, fonts, and style
No need to repeat preferences
```

### 6. Version Control

```
┌─────────────────────────────────────────────────────┐
│  📜 Version History                                 │
│                                                     │
│  Current ●────────────────────────────────────────  │
│                                                     │
│  ├── 10:45 AM  "Added pricing table"    [Restore]  │
│  ├── 10:32 AM  "Changed hero image"     [Restore]  │
│  ├── 10:15 AM  "Updated menu items"     [Restore]  │
│  ├── Yesterday "Initial design"         [Restore]  │
│  └── 2 days ago "Created site"          [Restore]  │
│                                                     │
│  💬 "Restore yesterday's version"                   │
│     AI: Done! Site restored to yesterday's state.  │
└─────────────────────────────────────────────────────┘
```

### 7. One-Click Deploy

```
┌─────────────────────────────────────────────────────┐
│  🚀 Deploy                                          │
│                                                     │
│  Live URL: myrestaurant.yourplatform.com  [Copy]   │
│                                                     │
│  Deploy to:                                        │
│  ┌─────────────────────────────────────────────┐   │
│  │ ▶️ Vercel          [Deploy] ✅ Connected     │   │
│  │ ▶️ Netlify         [Deploy] ○ Connect       │   │
│  │ 🌐 Custom Domain   [Setup]  ○ Configure     │   │
│  │ 📦 Download ZIP    [Export] Always available│   │
│  │ 🐙 GitHub Repo     [Push]   ○ Connect       │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  Last deployed: 2 minutes ago                      │
└─────────────────────────────────────────────────────┘
```

### 8. Built-in Analytics

```
┌─────────────────────────────────────────────────────┐
│  📊 Analytics                                       │
│                                                     │
│  This Week                     vs Last Week        │
│  ┌────────────────────────────────────────────┐    │
│  │  Visitors    1,247         ▲ +23%          │    │
│  │  Page Views  3,891         ▲ +18%          │    │
│  │  Avg Time    2m 34s        ▲ +12%          │    │
│  │  Bounce      34%           ▼ -5%           │    │
│  └────────────────────────────────────────────┘    │
│                                                     │
│  Popular Pages:                                    │
│  1. /menu ████████████████░░░░ 45%                 │
│  2. /     ████████████░░░░░░░░ 32%                 │
│  3. /reservation █████░░░░░░░░ 15%                 │
│                                                     │
│  💡 AI Insight:                                     │
│  "Reservation page has 67% drop-off.              │
│   Consider adding phone number or simplifying      │
│   the form."                                       │
└─────────────────────────────────────────────────────┘
```

---

## Technical Architecture

### Stack

```
┌─────────────────────────────────────────────────────┐
│  FRONTEND                                           │
│  ├── Next.js 14 (App Router)                       │
│  ├── React 18                                      │
│  ├── Tailwind CSS                                  │
│  ├── TypeScript                                    │
│  └── Framer Motion (animations)                    │
├─────────────────────────────────────────────────────┤
│  CMS                                               │
│  ├── Payload CMS (embedded)                        │
│  ├── Auto-generated schemas                        │
│  └── Admin UI                                      │
├─────────────────────────────────────────────────────┤
│  DATABASE                                          │
│  ├── PostgreSQL                                    │
│  └── Hosted: Supabase / Neon / PlanetScale        │
├─────────────────────────────────────────────────────┤
│  AI                                                │
│  ├── Claude API (Anthropic)                        │
│  ├── Code generation                               │
│  └── Natural language processing                   │
├─────────────────────────────────────────────────────┤
│  INFRASTRUCTURE                                    │
│  ├── Vercel (primary hosting)                      │
│  ├── AWS S3 (media storage)                        │
│  └── Redis (caching, real-time)                    │
└─────────────────────────────────────────────────────┘
```

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         YOUR PLATFORM                           │
│                                                                 │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────────────┐ │
│  │   Web App   │    │   API       │    │   AI Engine         │ │
│  │  (Next.js)  │◄──►│  (tRPC)     │◄──►│   (Claude)          │ │
│  │             │    │             │    │                     │ │
│  │  - Chat UI  │    │  - Auth     │    │  - Code generation  │ │
│  │  - Preview  │    │  - Projects │    │  - CMS schema gen   │ │
│  │  - Editor   │    │  - Deploy   │    │  - Content writing  │ │
│  └─────────────┘    └─────────────┘    └─────────────────────┘ │
│         │                  │                     │              │
│         │                  ▼                     │              │
│         │           ┌─────────────┐              │              │
│         │           │  Database   │              │              │
│         │           │ (PostgreSQL)│◄─────────────┘              │
│         │           │             │                             │
│         │           │  - Users    │                             │
│         │           │  - Projects │                             │
│         │           │  - Versions │                             │
│         │           └─────────────┘                             │
│         │                                                       │
│         ▼                                                       │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  GENERATED SITES                         │   │
│  │                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │   │
│  │  │   Site A     │  │   Site B     │  │   Site C     │  │   │
│  │  │  (Next.js)   │  │  (Next.js)   │  │  (Next.js)   │  │   │
│  │  │  + Payload   │  │  + Payload   │  │  + Payload   │  │   │
│  │  │  + DB        │  │  + DB        │  │  + DB        │  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │   │
│  │                                                          │   │
│  │  Hosted on: Vercel / Netlify / Self-hosted              │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Generated Project Structure

```
generated-site/
├── app/
│   ├── (frontend)/
│   │   ├── page.tsx              # Homepage
│   │   ├── menu/page.tsx         # Menu page
│   │   ├── about/page.tsx        # About page
│   │   ├── contact/page.tsx      # Contact page
│   │   └── reservation/page.tsx  # Reservation page
│   │
│   ├── (cms)/
│   │   └── admin/[[...segments]]/page.tsx  # CMS Admin
│   │
│   ├── api/
│   │   ├── [...payload]/route.ts # CMS API
│   │   └── reservation/route.ts  # Custom API
│   │
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   ├── sections/                 # Page sections
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   └── ...
│   └── forms/
│       └── ReservationForm.tsx
│
├── cms/
│   ├── collections/
│   │   ├── Pages.ts
│   │   ├── MenuItems.ts
│   │   ├── Reservations.ts
│   │   └── Settings.ts
│   └── payload.config.ts
│
├── lib/
│   ├── cms.ts                    # CMS utilities
│   └── utils.ts
│
├── public/
│   └── images/
│
├── tailwind.config.ts
├── next.config.js
└── package.json
```

### AI Code Generation Flow

```
User: "Add a testimonials section with 3 reviews"

┌─────────────────────────────────────────────────────────────┐
│  AI Processing Pipeline                                     │
│                                                             │
│  1. Parse Intent                                           │
│     └── Action: ADD_SECTION                                │
│     └── Type: TESTIMONIALS                                 │
│     └── Count: 3                                           │
│                                                             │
│  2. Generate CMS Schema                                    │
│     └── Collection: testimonials                           │
│     └── Fields: author, role, content, avatar, rating      │
│                                                             │
│  3. Generate Component                                     │
│     └── components/sections/Testimonials.tsx               │
│                                                             │
│  4. Generate Seed Data                                     │
│     └── 3 sample testimonials                              │
│                                                             │
│  5. Update Page                                            │
│     └── Import component                                   │
│     └── Add to page layout                                 │
│                                                             │
│  6. Deploy Changes                                         │
│     └── Hot reload preview                                 │
│     └── Save to version history                            │
└─────────────────────────────────────────────────────────────┘
```

---

## User Flow

### New User Journey

```
1. Landing Page
   └── "Build your website with AI"
   └── [Start Free]

2. Sign Up
   └── Email / Google / GitHub

3. Onboarding
   ┌─────────────────────────────────────────────────────┐
   │  What type of site do you need?                     │
   │                                                     │
   │  ○ Restaurant / Cafe                               │
   │  ○ Portfolio / Personal                            │
   │  ○ Business / Corporate                            │
   │  ○ E-commerce / Shop                               │
   │  ○ Blog / Content                                  │
   │  ○ Other                                           │
   └─────────────────────────────────────────────────────┘

4. Brand Setup (Optional)
   └── Colors, fonts, style preferences

5. Chat Builder
   └── AI conversation to build site

6. Preview & Edit
   └── Real-time preview
   └── Visual + Chat editing

7. Deploy
   └── Custom subdomain immediately
   └── Custom domain (Pro)

8. Manage
   └── CMS for content
   └── Analytics
   └── AI for updates
```

### Returning User Journey

```
1. Login

2. Dashboard
   ┌─────────────────────────────────────────────────────┐
   │  My Sites                                           │
   │                                                     │
   │  ┌─────────────┐  ┌─────────────┐  ┌───────────┐  │
   │  │ Restaurant  │  │  Portfolio  │  │  + New    │  │
   │  │ site.com    │  │  john.dev   │  │   Site    │  │
   │  │ [Edit]      │  │ [Edit]      │  │           │  │
   │  └─────────────┘  └─────────────┘  └───────────┘  │
   └─────────────────────────────────────────────────────┘

3. Edit Site
   └── Chat: "Add holiday hours to contact page"
   └── Or: Visual editor
   └── Or: CMS admin

4. Publish
   └── One-click deploy
```

---

## Business Model

### Pricing Tiers

| Plan         | Price   | Features                                                  |
| ------------ | ------- | --------------------------------------------------------- |
| **Free**     | $0      | 1 site, subdomain only, basic CMS, 100 AI messages/mo     |
| **Pro**      | $29/mo  | 3 sites, custom domain, full CMS, unlimited AI, analytics |
| **Business** | $79/mo  | 10 sites, priority support, team members, white-label     |
| **Agency**   | $199/mo | Unlimited sites, client billing, API access, reseller     |

### Add-ons

| Add-on             | Price        |
| ------------------ | ------------ |
| Extra site         | $10/mo       |
| Export/Download    | $99 one-time |
| Custom development | $150/hr      |
| Priority support   | $49/mo       |

### Revenue Projections

```
Year 1 Target: 500 paying customers

Revenue Mix:
├── 300 × Pro ($29)      = $8,700/mo
├── 150 × Business ($79) = $11,850/mo
├── 50 × Agency ($199)   = $9,950/mo
└── Total MRR            = $30,500/mo
                         = $366,000/year

Costs:
├── AI API (~$3/customer)    = $1,500/mo
├── Infrastructure           = $500/mo
├── Tools & Services         = $300/mo
└── Total                    = $2,300/mo

Gross Margin: 92%
```

---

## MVP Scope

### Phase 1: MVP (8-10 weeks)

**Must Have:**

- [ ] User authentication
- [ ] Project creation
- [ ] Chat interface with Claude
- [ ] Basic code generation (pages, components)
- [ ] Real-time preview
- [ ] Payload CMS integration (auto-generated)
- [ ] Basic CMS admin UI
- [ ] Vercel deployment
- [ ] Subdomain hosting

**Templates (3-5):**

- [ ] Restaurant
- [ ] Portfolio
- [ ] Business Landing Page

### Phase 2: Growth (4-6 weeks)

- [ ] Custom domains
- [ ] Visual editor (click to edit)
- [ ] Version history
- [ ] Brand memory
- [ ] More templates (10+)
- [ ] Analytics (basic)
- [ ] Team members

### Phase 3: Scale (6-8 weeks)

- [ ] Component marketplace
- [ ] Advanced analytics
- [ ] A/B testing
- [ ] Multi-language
- [ ] White-label option
- [ ] API access
- [ ] Mobile app export

---

## Technical Requirements

### Development Team

**Minimum Viable Team:**

```
1 × Full-stack Developer (Next.js, TypeScript)
    - Core platform development
    - AI integration
    - CMS setup

1 × AI/ML Engineer (or same person)
    - Prompt engineering
    - Code generation quality
    - AI fine-tuning
```

**Ideal Team:**

```
1 × Frontend Developer (React, Next.js)
1 × Backend Developer (Node.js, PostgreSQL)
1 × AI Engineer (Claude, prompts)
1 × Designer (UI/UX)
```

### Infrastructure Costs (Monthly)

| Service    | Free Tier  | Production  |
| ---------- | ---------- | ----------- |
| Vercel     | $0 (hobby) | $20-100     |
| Supabase   | $0 (500MB) | $25-100     |
| Claude API | $5 credit  | $100-500    |
| AWS S3     | $0 (5GB)   | $10-50      |
| Domain     | -          | $15/year    |
| Monitoring | $0         | $20-50      |
| **Total**  | ~$0        | $175-800/mo |

### Development Tools

```
Required:
├── Claude API key (console.anthropic.com)
├── Vercel account
├── Supabase/Neon account
├── GitHub repository

Recommended:
├── Linear/Notion (project management)
├── Figma (design)
├── Sentry (error tracking)
├── PostHog (analytics)
```

---

## Competitive Analysis

### Direct Competitors

| Competitor     | Strengths               | Weaknesses         | Our Advantage     |
| -------------- | ----------------------- | ------------------ | ----------------- |
| **Lovable**    | Fast, modern, AI-first  | No CMS, lock-in    | CMS + No lock-in  |
| **Builder.io** | Visual editor, headless | Complex, expensive | Simpler, AI-first |
| **Webflow**    | Powerful, beautiful     | Learning curve, $$ | AI does the work  |
| **Framer**     | Modern, fast            | Limited CMS        | Better CMS        |

### Indirect Competitors

| Competitor          | Why they're different |
| ------------------- | --------------------- |
| **WordPress**       | Old tech, complex     |
| **Wix/Squarespace** | Lock-in, templates    |
| **Shopify**         | E-commerce focused    |
| **Carrd**           | Too simple            |

### Our Positioning

```
"Lovable's AI speed + WordPress's content freedom"

We are NOT:
- Another page builder
- Another WordPress alternative
- Another Wix clone

We ARE:
- AI-first (build by chatting)
- Modern stack (React/Next.js)
- Client-friendly (CMS for non-coders)
- Freedom-focused (export everything)
```

---

## Marketing Strategy

### Launch Plan

**Pre-launch (4 weeks before):**

- [ ] Landing page with waitlist
- [ ] Twitter/X presence
- [ ] LinkedIn articles
- [ ] Product Hunt coming soon

**Launch:**

- [ ] Product Hunt launch
- [ ] Hacker News post
- [ ] Twitter threads
- [ ] YouTube demo video

**Post-launch:**

- [ ] Content marketing (tutorials, comparisons)
- [ ] SEO (AI website builder, no-code, etc.)
- [ ] Partnerships (agencies, freelancers)
- [ ] Affiliate program

### Key Messages

```
For Business Owners:
"Get a modern website in minutes. Edit it yourself forever."

For Developers/Agencies:
"Build client sites 10x faster. Give them a CMS they can use."

For Startups:
"Lovable-quality sites, but you actually own them."
```

---

## Success Metrics

### MVP Success (Month 1-3)

| Metric           | Target |
| ---------------- | ------ |
| Signups          | 500    |
| Sites created    | 200    |
| Paid conversions | 20     |
| MRR              | $500   |

### Growth Success (Month 4-6)

| Metric         | Target |
| -------------- | ------ |
| Signups        | 2,000  |
| Sites created  | 1,000  |
| Paid customers | 100    |
| MRR            | $3,000 |

### Scale Success (Month 7-12)

| Metric         | Target  |
| -------------- | ------- |
| Signups        | 10,000  |
| Active sites   | 5,000   |
| Paid customers | 500     |
| MRR            | $15,000 |

---

## Risks & Mitigations

| Risk                          | Probability | Impact | Mitigation                         |
| ----------------------------- | ----------- | ------ | ---------------------------------- |
| AI code quality issues        | High        | High   | Templates, human review, iteration |
| Competitor copies idea        | Medium      | Medium | Move fast, build community         |
| Claude API costs spike        | Medium      | High   | Caching, Haiku for simple tasks    |
| Users don't convert free→paid | High        | High   | Clear value in paid tier           |
| Technical complexity          | High        | High   | Start simple, iterate              |

---

## Next Steps

### Immediate (This Week)

1. [ ] Validate idea with 10 potential users
2. [ ] Set up development environment
3. [ ] Create basic Next.js + Payload template
4. [ ] Test Claude code generation

### Short-term (Next 2 Weeks)

1. [ ] Build chat interface prototype
2. [ ] Implement basic code generation
3. [ ] Set up Vercel deployment pipeline
4. [ ] Create first template (Restaurant)

### Medium-term (Next Month)

1. [ ] Complete MVP features
2. [ ] Internal testing
3. [ ] Beta launch (10-20 users)
4. [ ] Iterate based on feedback

---

## Appendix

### Sample AI Prompts

**Site Creation:**

```
System: You are a website builder AI. Generate Next.js code with
Tailwind CSS. Create Payload CMS collections for editable content.
Follow the project structure provided.

User: Build me a restaurant website with a menu page and reservations.
```

**Component Generation:**

```
System: Generate a React component using Tailwind CSS. Make it
responsive and accessible. Include TypeScript types.

User: Create a testimonials section with 3 cards showing customer
reviews with photos, names, and star ratings.
```

### CMS Schema Example

```typescript
// cms/collections/MenuItems.ts
import { CollectionConfig } from 'payload/types';

export const MenuItems: CollectionConfig = {
  slug: 'menu-items',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'price',
      type: 'number',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'menu-categories',
    },
    {
      name: 'isAvailable',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
};
```

---

## Contact

**Project Lead:** [Your Name]
**Email:** [your@email.com]
**Last Updated:** March 2025

---

_This document is a living specification and will be updated as the project evolves._
