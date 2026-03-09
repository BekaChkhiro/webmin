# AI Website Builder with Built-in CMS

**Project Plan**

---

## Project Overview

**Vision Statement:** "Build with AI. Edit without code. Own everything."

**Description:**
A modern AI-powered website builder that combines Lovable-style conversational interface with a built-in CMS for non-technical content editing. Unlike traditional builders, users can export and self-host their sites, ensuring no vendor lock-in. The platform generates production-ready Next.js applications with embedded Payload CMS, allowing clients to manage content without code.

**Target Users:**

- Primary: Small Business Owners (restaurants, salons, clinics)
- Primary: Freelancers & Small Agencies (building sites for clients)
- Secondary: Startups (needing fast, modern landing pages)

**Project Type:** Full-Stack Platform (AI-powered SaaS)

**Created:** 2026-03-09
**Last Updated:** 2026-03-09
**Status:** In Progress
**Plugin Version:** 1.2.0

**Recent Changes:**

- ✅ Switched from Vercel to Railway (all-in-one solution)
- ✅ Switched from Supabase to Railway PostgreSQL with Prisma
- ✅ Switched from AWS S3 to Cloudflare R2 (99% cost savings on egress)
- ✅ Added NextAuth.js authentication (Prisma adapter)
- ✅ Added detailed Prisma schema for file metadata
- ✅ Added cost analysis showing 53% infrastructure savings

---

## Tech Stack

### Platform (Main Application)

**Frontend:**

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- tRPC (API layer)

**Backend:**

- Next.js API Routes
- tRPC server
- PostgreSQL (user data, projects, versions)
- Redis (caching, real-time WebSocket)

**AI Integration:**

- Claude API (Anthropic)
- Code generation prompts
- Natural language processing

**Infrastructure:**

- Railway (platform hosting + database + cache)
- Railway PostgreSQL (user data, project metadata)
- Railway Redis (session, cache, rate limiting)
- Cloudflare R2 (file storage - generated sites & user uploads)

### Generated Sites

**Framework:**

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

**CMS:**

- Payload CMS (embedded)
- Auto-generated collections
- Admin UI

**Deployment:**

- Vercel (user sites deployment option)
- Railway (alternative deployment option)
- Export to ZIP (self-hosting, no vendor lock-in)
- Files stored in Cloudflare R2

---

## Architecture Decision

**Repository Structure:** Monorepo with Turborepo

```
ai-cms-builder/
├── apps/
│   ├── platform/          # Main SaaS platform
│   ├── site-template/     # Base template for generated sites
│   └── docs/              # Documentation site
├── packages/
│   ├── ui/                # Shared UI components
│   ├── cms-generator/     # Payload schema generator
│   ├── ai-engine/         # Claude integration & prompts
│   ├── code-generator/    # React/Next.js code generation
│   └── config/            # Shared configs (tsconfig, eslint, etc.)
└── turbo.json
```

**Testing Strategy:** Jest + Playwright + Manual QA Checklists

**Deployment Architecture:**

```
┌─────────────────────────────────────────┐
│  🚂 RAILWAY (All Platform Services)    │
│  ├─ Next.js Platform App                │
│  ├─ PostgreSQL Database                 │
│  └─ Redis Cache                         │
└─────────────────────────────────────────┘
           │
           │ SDK Connection
           ▼
┌─────────────────────────────────────────┐
│  ☁️ CLOUDFLARE R2                      │
│  ├─ /generated-sites/{projectId}/      │
│  ├─ /user-uploads/{userId}/            │
│  └─ /site-exports/{projectId}/         │
└─────────────────────────────────────────┘
```

**Storage Strategy:**

- **Railway:** Application code, database records (metadata), cache
- **Cloudflare R2:** All files (generated code, user images, exports)
- **PostgreSQL:** File metadata with R2 keys (not actual files)
- **Cost Benefit:** R2 has $0 egress fees (vs $90/TB on S3)

---

## Development Phases

### Phase 1: Foundation & Core Infrastructure (Weeks 1-3)

**Goal:** Set up development environment, authentication, database, and basic project structure

### Phase 2: AI Chat Builder & Code Generation (Weeks 4-5)

**Goal:** Implement conversational AI interface and code generation engine

### Phase 3: Real-time Preview & CMS Integration (Weeks 6-7)

**Goal:** Build live preview system and auto-generate Payload CMS schemas

### Phase 4: Deployment & Testing (Week 8)

**Goal:** Railway production deployment, user site deployment options, comprehensive testing, and MVP polish

### Phase 5: Growth Features (Post-MVP)

**Goal:** Version control, brand memory, analytics, visual editor

---

## Phase 1: Foundation & Core Infrastructure

**Duration:** 3 weeks
**Focus:** Small, incremental tasks with minimal context switching

### Phase 1 Tasks

#### T1.1: Initialize Monorepo with Turborepo

- [x] **Status**: DONE ✅
- **Complexity**: Low
- **Dependencies**: None
- **Description**:
  - Run `npx create-turbo@latest` to scaffold monorepo
  - Configure workspace structure (apps/platform, apps/site-template, packages/\*)
  - Set up package.json scripts for dev, build, test
  - Configure Turborepo pipeline in turbo.json
- **Testing**:
  - Manual: Verify `turbo dev` runs all apps
  - Manual: Test `turbo build` builds all packages

#### T1.2: Configure TypeScript and ESLint

- [ ] **Status**: IN_PROGRESS 🔄
- **Complexity**: Low
- **Dependencies**: T1.1
- **Description**:
  - Create shared tsconfig in packages/config
  - Set up ESLint with Next.js and React rules
  - Configure prettier for code formatting
  - Add pre-commit hooks with husky
- **Testing**:
  - Manual: Run `turbo lint` - should pass
  - Manual: Test auto-formatting on save in VSCode

#### T1.3: Set up Railway PostgreSQL Database

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.1
- **Description**:
  - Create Railway project: `railway login && railway init`
  - Add PostgreSQL service: `railway add postgresql`
  - Install Prisma: `npm install prisma @prisma/client`
  - Define Prisma schema (users, projects, sites, generated_files, user_uploads)
  - Railway auto-generates DATABASE_URL environment variable
  - Create and run migrations: `npx prisma migrate dev`
  - Generate Prisma client: `npx prisma generate`
  - Document schema in `/docs/database-schema.md`
- **Testing**:
  - Connect to Railway PostgreSQL dashboard
  - Verify all tables created correctly
  - Test connection from local: `railway run npm run dev`
  - Run seed script to populate test data

#### T1.4: Initialize Platform App (Next.js 14)

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.1, T1.2
- **Description**:
  - Create Next.js 14 app in `apps/platform`
  - Set up App Router structure
  - Configure Tailwind CSS with design tokens
  - Create base layout component
  - Add environment variables template
- **Testing**:
  - Manual: Run `npm run dev`, verify homepage loads
  - Manual: Test Tailwind classes render correctly

#### T1.5: Implement Basic Authentication UI (Login/Register)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T1.4
- **Description**:
  - Create login page with email/password form
  - Create register page with validation
  - Add form components (Input, Button, Label)
  - Implement client-side validation with zod
  - Add loading states and error messages
- **Testing**:
  - Manual: Fill forms with invalid data, verify error messages
  - Manual: Test responsive design on mobile
  - Playwright: E2E test for navigation between login/register

#### T1.6: Integrate NextAuth.js Authentication (Backend)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T1.3, T1.5
- **Description**:
  - Install NextAuth.js: `npm install next-auth @auth/prisma-adapter`
  - Create `/app/api/auth/[...nextauth]/route.ts`
  - Configure Prisma adapter for session storage
  - Set up Credentials provider (email/password)
  - Add bcrypt for password hashing: `npm install bcrypt @types/bcrypt`
  - Configure session strategy and JWT
  - Add NEXTAUTH_SECRET and NEXTAUTH_URL env vars
- **Testing**:
  - Unit: Test password hashing and verification
  - E2E: Register new user, verify in Railway PostgreSQL
  - E2E: Login with credentials, check session cookie
  - Manual: Test protected API routes

#### T1.7: Create Protected Dashboard Layout

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.6
- **Description**:
  - Create dashboard layout with sidebar
  - Add authentication middleware for protected routes
  - Implement logout functionality
  - Create user profile dropdown
  - Add navigation menu items (placeholder)
- **Testing**:
  - Manual: Try accessing dashboard without login (should redirect)
  - Manual: Login and verify dashboard loads
  - Manual: Test logout, verify redirect to login

#### T1.8: Set up Railway Redis Cache

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.3
- **Description**:
  - Add Redis service to Railway: `railway add redis`
  - Railway auto-generates REDIS_URL environment variable
  - Install ioredis: `npm install ioredis`
  - Create Redis client wrapper with reconnection logic
  - Implement cache helpers (get, set, del, expire)
  - Add Redis connection health check endpoint
- **Testing**:
  - Verify Redis service in Railway dashboard
  - Unit: Test Redis client connection
  - Unit: Test cache operations (set/get/del)
  - Manual: Monitor Redis memory usage in Railway

#### T1.9: Initialize Site Template App

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.1, T1.2
- **Description**:
  - Create Next.js 14 app in `apps/site-template`
  - Set up basic folder structure (app/, components/, lib/)
  - Configure Tailwind CSS
  - Create sample homepage component
  - Document template structure in README
- **Testing**:
  - Manual: Run site-template independently, verify it builds
  - Manual: Test hot reload during development

#### T1.10: Create Database Models and API Layer (tRPC)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T1.3, T1.4
- **Description**:
  - Install tRPC: `npm install @trpc/server @trpc/client @trpc/react-query @trpc/next`
  - Set up tRPC context with Prisma client
  - Create tRPC router structure (auth, projects, sites, files)
  - Implement CRUD operations for projects
  - Add input validation with zod
  - Create file metadata procedures (for R2 files)
- **Testing**:
  - Unit: Test each tRPC procedure with mock data
  - Unit: Validate input schemas with zod
  - Integration: Test API calls from frontend

#### T1.11: Set up Cloudflare R2 Storage

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T1.3, T1.10
- **Description**:
  - Create Cloudflare account (if needed) at cloudflare.com
  - Navigate to R2 and create bucket: `ai-cms-builder-files`
  - Generate R2 API tokens (R2 → Manage R2 API Tokens → Create API Token)
  - Add Railway env vars: R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME
  - Install AWS SDK: `npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner`
  - Create `/lib/storage.ts` with S3-compatible R2 client
  - Implement upload/download utilities for R2
  - Create folder structure: generated-sites/, user-uploads/, site-exports/
  - Test file operations (upload, download, delete, signed URLs)
- **Testing**:
  - Upload test file to R2, verify in Cloudflare dashboard
  - Download file and verify content matches
  - Test signed URLs (temporary access links)
  - Test with files >10MB (multipart upload)

### Phase 1 Testing Checkpoint

**Manual Testing Checklist:**

- [ ] User can register with email/password
- [ ] User can login and access dashboard
- [ ] User can logout
- [ ] Protected routes redirect unauthenticated users
- [ ] Railway PostgreSQL tables are created correctly
- [ ] Railway Redis cache is connected and functional
- [ ] Cloudflare R2 bucket is accessible
- [ ] File upload to R2 works (test with sample image)
- [ ] All monorepo apps build successfully
- [ ] TypeScript compilation passes with no errors
- [ ] ESLint passes with no errors

**Automated Tests:**

- [ ] Run `npm test` - all unit tests pass
- [ ] Run `npx playwright test` - E2E auth flow passes
- [ ] Run `turbo build` - all packages build without errors
- [ ] Railway services health check passes

**Exit Criteria:**

- ✅ Authentication flow works end-to-end (NextAuth.js)
- ✅ Railway PostgreSQL connected with Prisma
- ✅ Railway Redis cache operational
- ✅ Cloudflare R2 storage configured
- ✅ Monorepo structure is functional
- ✅ Development environment is stable
- ✅ All Phase 1 tests pass

---

## Phase 2: AI Chat Builder & Code Generation

**Duration:** 2 weeks
**Focus:** Conversational AI and code generation engine

### Phase 2 Tasks

#### T2.1: Set up Claude API Integration (packages/ai-engine)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T1.10
- **Description**:
  - Create ai-engine package
  - Install @anthropic-ai/sdk
  - Create Claude client with streaming support
  - Implement rate limiting and error handling
  - Add token usage tracking
- **Testing**:
  - Unit: Test Claude API connection
  - Unit: Test streaming response handling
  - Manual: Send test prompt, verify response

#### T2.2: Design AI Prompt Templates for Site Generation

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T2.1
- **Description**:
  - Create system prompt for site builder agent
  - Define structured output format (JSON)
  - Create prompt templates for different site types (restaurant, portfolio, business)
  - Implement prompt engineering for component generation
  - Document prompt structure in `/docs/prompts.md`
- **Testing**:
  - Manual: Test prompts with Claude API playground
  - Unit: Validate JSON schema of AI responses
  - Manual: Generate 5 sample sites, review quality

#### T2.3: Create Chat UI Component (Chat Interface)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T1.7
- **Description**:
  - Build chat message component (user/assistant)
  - Create chat input with auto-resize textarea
  - Add typing indicator animation
  - Implement scroll-to-bottom behavior
  - Add code block syntax highlighting
- **Testing**:
  - Manual: Send multiple messages, verify layout
  - Manual: Test responsive design on mobile
  - Playwright: E2E test chat interaction

#### T2.4: Implement Streaming Chat Backend (tRPC Subscription)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T2.1, T2.3
- **Description**:
  - Create tRPC subscription for streaming responses
  - Implement server-sent events (SSE) for real-time updates
  - Connect Claude API streaming to tRPC
  - Add conversation history management
  - Handle connection errors gracefully
- **Testing**:
  - Unit: Test SSE connection lifecycle
  - Integration: Test full streaming from Claude to frontend
  - Manual: Monitor network tab for SSE events

#### T2.5: Create Code Generation Engine (packages/code-generator)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T2.2
- **Description**:
  - Create code-generator package
  - Implement React component code generation from AI output
  - Create Next.js page generation templates
  - Add Tailwind CSS class generation
  - Implement file structure generation (pages, components, styles)
- **Testing**:
  - Unit: Test component generation with sample input
  - Unit: Validate generated TypeScript code syntax
  - Manual: Generate component, copy to project, verify it compiles

#### T2.6: Parse AI Responses and Extract Site Structure

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T2.2, T2.5
- **Description**:
  - Create JSON parser for AI responses
  - Extract site metadata (name, pages, components)
  - Validate required fields
  - Handle malformed AI responses
  - Create fallback templates for parsing errors
- **Testing**:
  - Unit: Test parser with valid AI responses
  - Unit: Test parser with malformed JSON
  - Manual: Review parsed output for accuracy

#### T2.7: Implement Project Creation Flow (Chat → Generate → Save)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T2.4, T2.6, T1.10
- **Description**:
  - Create project creation tRPC procedure
  - Implement chat conversation storage
  - Generate site code from AI response
  - Save generated files to database (or S3)
  - Create project metadata record
- **Testing**:
  - Integration: Full flow from chat to project creation
  - Manual: Start chat, generate site, verify saved in dashboard
  - Unit: Test database record creation

#### T2.8: Create Project Dashboard (List View)

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.7, T1.10
- **Description**:
  - Build project list component with cards
  - Display project name, thumbnail, last modified
  - Add "New Project" button with modal
  - Implement project search/filter
  - Add loading skeletons
- **Testing**:
  - Manual: Create multiple projects, verify list updates
  - Manual: Test search functionality
  - Playwright: E2E test project creation from dashboard

#### T2.9: Add Basic Error Handling and User Feedback

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T2.4, T2.7
- **Description**:
  - Create toast notification component
  - Add error boundaries to catch React errors
  - Implement retry logic for failed AI requests
  - Display user-friendly error messages
  - Add loading states for async operations
- **Testing**:
  - Manual: Trigger errors (disconnect network), verify messages
  - Manual: Test retry functionality
  - Unit: Test error boundary rendering

#### T2.10: Optimize AI Prompts for Cost (Use Haiku for Simple Tasks)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T2.2
- **Description**:
  - Implement model selection logic (Haiku vs Sonnet)
  - Use Haiku for simple requests (updates, small changes)
  - Use Sonnet for complex generation (full sites)
  - Track token usage per request
  - Add cost monitoring dashboard (admin)
- **Testing**:
  - Unit: Test model selection logic
  - Manual: Compare quality between Haiku and Sonnet
  - Manual: Review cost metrics in admin panel

### Phase 2 Testing Checkpoint

**Manual Testing Checklist:**

- [ ] User can start a new chat conversation
- [ ] AI responds to site generation requests
- [ ] Chat messages stream in real-time
- [ ] Code is generated from AI responses
- [ ] Projects are created and saved to database
- [ ] Projects appear in dashboard
- [ ] Error messages display correctly
- [ ] Cost tracking works for AI API calls

**Automated Tests:**

- [ ] Run `npm test` - all unit tests pass
- [ ] Run E2E test: Create project via chat
- [ ] Run integration test: AI → Parser → Code Generator
- [ ] Validate generated TypeScript code compiles

**Exit Criteria:**

- ✅ Chat interface is functional and responsive
- ✅ AI generates valid site structures
- ✅ Code generator produces working React components
- ✅ Projects can be created end-to-end
- ✅ All Phase 2 tests pass

---

## Phase 3: Real-time Preview & CMS Integration

**Duration:** 2 weeks
**Focus:** Live preview and auto-generated CMS

### Phase 3 Tasks

#### T3.1: Set up WebSocket Server for Real-time Updates

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T1.8
- **Description**:
  - Install Socket.io or use Supabase Realtime
  - Create WebSocket server in API route
  - Implement room-based connections (per project)
  - Add authentication to WebSocket connections
  - Handle reconnection logic
- **Testing**:
  - Unit: Test WebSocket connection/disconnection
  - Manual: Open preview, verify WebSocket connects
  - Load test: Connect 10 concurrent clients

#### T3.2: Create Preview Frame Component (iframe-based)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T2.8
- **Description**:
  - Build iframe preview component
  - Implement responsive viewport controls (mobile, tablet, desktop)
  - Add refresh preview button
  - Create loading state while preview builds
  - Style iframe container with device frames
- **Testing**:
  - Manual: Load preview, test viewport switching
  - Manual: Verify iframe security (sandbox attributes)
  - Playwright: E2E test preview loading

#### T3.3: Implement Hot Reload for Preview (Code Changes → Preview Update)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T3.1, T3.2, T2.5
- **Description**:
  - Detect code changes in generated files
  - Trigger rebuild of preview bundle
  - Send update event via WebSocket
  - Implement hot module replacement in preview iframe
  - Add debouncing to prevent excessive rebuilds
- **Testing**:
  - Manual: Make code change, verify preview updates < 500ms
  - Manual: Test rapid changes (type quickly)
  - Integration: Test WebSocket event delivery

#### T3.4: Build File System with Cloudflare R2

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T2.5, T1.11
- **Description**:
  - Implement file upload to R2 bucket (folder: `generated-sites/{projectId}/`)
  - Store file metadata in PostgreSQL (GeneratedFile model with r2Key, filePath, fileSize)
  - Create folder structure: app/, components/, lib/, public/, etc.
  - Implement batch file upload (multiple files in one operation)
  - Add file versioning support (version field in database)
  - Create file retrieval API (download from R2, return content)
  - Implement file deletion (soft delete in DB, lazy delete from R2)
  - Add progress tracking for large uploads
- **Testing**:
  - Upload 100+ generated files to R2, verify in Cloudflare dashboard
  - Download files and verify content integrity
  - Test with 1000+ files (performance benchmark)
  - Test concurrent uploads (10 projects at once)
  - Verify file metadata stored correctly in PostgreSQL

#### T3.5: Install and Configure Payload CMS (packages/cms-generator)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T1.9
- **Description**:
  - Install Payload CMS in site-template
  - Configure Payload with PostgreSQL adapter
  - Set up admin UI route (/admin)
  - Create basic collections (Pages, Media)
  - Test Payload CMS independently
- **Testing**:
  - Manual: Access /admin, verify Payload UI loads
  - Manual: Create test page in CMS
  - Unit: Test Payload API endpoints

#### T3.6: Create CMS Schema Generator (AI → Payload Collections)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T2.6, T3.5
- **Description**:
  - Parse site structure from AI response
  - Generate Payload collection configs dynamically
  - Create field definitions based on content type
  - Handle relationships between collections
  - Generate seed data for new collections
- **Testing**:
  - Unit: Test schema generation with sample input
  - Manual: Generate site, verify CMS collections created
  - Integration: Test generated CMS with data entry

#### T3.7: Inject CMS into Generated Sites (Auto-integrate Payload)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T3.6, T2.5
- **Description**:
  - Modify code generator to include Payload imports
  - Generate API routes for Payload
  - Add CMS data fetching to page components
  - Configure Payload in next.config.js
  - Update build process to include CMS
- **Testing**:
  - Manual: Generate site, access /admin route
  - Manual: Add CMS content, verify it displays on frontend
  - E2E: Full flow from generation to CMS usage

#### T3.8: Create CMS Content Management UI (Platform View)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T3.7
- **Description**:
  - Add "Edit Content" button in project dashboard
  - Create proxy to Payload admin UI (iframe or direct link)
  - Display CMS collections in sidebar
  - Add quick links to common tasks (add page, upload media)
  - Show CMS status (connected/disconnected)
- **Testing**:
  - Manual: Click "Edit Content", verify CMS loads
  - Manual: Create content in CMS, verify on site
  - Playwright: E2E test CMS access from dashboard

#### T3.9: Implement Split-Screen Editor (Chat + Preview)

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T2.3, T3.2
- **Description**:
  - Create resizable split pane component
  - Place chat on left, preview on right
  - Add collapse/expand buttons
  - Save pane sizes to localStorage
  - Make responsive (stack on mobile)
- **Testing**:
  - Manual: Resize panes, verify state persists
  - Manual: Test on mobile (should stack)
  - Manual: Verify no layout overflow issues

#### T3.10: Add Preview Error Handling (Show Build Errors)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T3.3
- **Description**:
  - Catch build errors during preview generation
  - Display errors in preview frame (overlay)
  - Show stack traces in development mode
  - Add "Report Error" button to send to AI for fix
  - Implement error recovery suggestions
- **Testing**:
  - Manual: Introduce TypeScript error, verify error display
  - Manual: Click "Report Error", verify AI receives error
  - Unit: Test error parsing logic

### Phase 3 Testing Checkpoint

**Manual Testing Checklist:**

- [ ] Preview frame loads generated site
- [ ] Code changes trigger preview updates in real-time
- [ ] WebSocket connection is stable
- [ ] Payload CMS is accessible at /admin
- [ ] CMS collections are auto-generated from AI response
- [ ] Content added in CMS appears on frontend
- [ ] Split-screen editor is functional
- [ ] Preview errors are displayed clearly
- [ ] Files are stored correctly (S3 or database)

**Automated Tests:**

- [ ] Run `npm test` - all unit tests pass
- [ ] Run E2E test: Generate site → Preview loads
- [ ] Run E2E test: Edit CMS content → Preview updates
- [ ] Run integration test: WebSocket events deliver correctly

**Exit Criteria:**

- ✅ Real-time preview works reliably
- ✅ CMS is auto-generated and functional
- ✅ Users can edit content without code
- ✅ Split-screen editor enhances workflow
- ✅ All Phase 3 tests pass

---

## Phase 4: Deployment & MVP Polish

**Duration:** 1 week
**Focus:** Vercel integration and comprehensive testing

### Phase 4 Tasks

#### T4.1: Set up Railway Production Deployment

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T3.7
- **Description**:
  - Connect GitHub repository to Railway project
  - Configure production environment variables in Railway
  - Set up auto-deploy on push to main branch
  - Configure custom domain (optional): your-platform.railway.app
  - Set up Railway health checks for platform app
  - Configure deployment triggers (push to main → auto-deploy)
  - Document production deployment process
- **Testing**:
  - Push to main branch, verify auto-deploy triggers
  - Check production environment in Railway dashboard
  - Test platform app loads at production URL
  - Verify all Railway services connected (PostgreSQL, Redis, R2)

#### T4.2: Implement User Site Deployment (Vercel/Railway)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T4.1, T3.4
- **Description**:
  - **Option A: Vercel Deployment**
    - Create Vercel OAuth app for user authorization
    - Download files from R2 for deployment
    - Use Vercel API to create project and deploy
    - Configure environment variables (DATABASE_URL for Payload CMS)
    - Return deployment URL to user
  - **Option B: Railway Deployment (alternative)**
    - Create new Railway project via API
    - Push generated code from R2 to Railway
    - Configure PostgreSQL for user's Payload CMS
    - Return Railway project URL
  - Store deployment metadata in database (Deployment model)
  - Handle deployment status polling and updates
  - Add deployment history tracking
- **Testing**:
  - Deploy test site to Vercel, verify site is live
  - Deploy test site to Railway, verify functionality
  - Test with multiple simultaneous deployments
  - Verify Payload CMS works on deployed site
  - Test custom domain configuration (Vercel)

#### T4.3: Create Deployment Status UI (Progress Indicator)

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T4.2
- **Description**:
  - Build deployment status component
  - Show progress: "Building", "Deploying", "Success"
  - Display deployment URL when ready
  - Add "View Live Site" button
  - Handle deployment errors gracefully
- **Testing**:
  - Manual: Deploy site, verify status updates
  - Manual: Test error state (cancel deployment)
  - Playwright: E2E test deployment flow

#### T4.4: Add Subdomain Generation (yoursite.platform.com)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T4.2
- **Description**:
  - Generate unique subdomains for each project
  - Check subdomain availability
  - Configure DNS records (if using custom domain)
  - Update Vercel project with subdomain
  - Handle subdomain conflicts
- **Testing**:
  - Manual: Deploy site, verify subdomain works
  - Unit: Test subdomain generation algorithm
  - Manual: Test subdomain uniqueness enforcement

#### T4.5: Create Export to ZIP Feature (No Lock-in)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T3.4
- **Description**:
  - Install JSZip: `npm install jszip`
  - Download all project files from R2 (generated-sites/{projectId}/\*)
  - Create ZIP archive with proper folder structure
  - Add README.md with setup instructions (npm install, env vars, etc.)
  - Include .env.example template
  - Upload ZIP to R2 (site-exports/{projectId}/site-{timestamp}.zip)
  - Generate temporary signed URL (expires in 1 hour)
  - Trigger browser download via signed URL
  - Store export history in database
- **Testing**:
  - Export site, download ZIP, unzip locally
  - Run `npm install && npm run dev` - verify site works
  - Test Payload CMS functionality in exported site
  - Verify README instructions are accurate
  - Test with large projects (500+ files)

#### T4.6: Implement Basic Usage Analytics (Plausible or PostHog)

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.4
- **Description**:
  - Install analytics library (Plausible or PostHog)
  - Track key events (signup, project created, deployment)
  - Add analytics dashboard for admin
  - Respect user privacy (GDPR-compliant)
  - Document tracked events
- **Testing**:
  - Manual: Perform actions, verify events in analytics dashboard
  - Manual: Test opt-out functionality
  - Unit: Test event tracking functions

#### T4.7: Write Comprehensive E2E Tests (Happy Path)

- [ ] **Status**: TODO
- **Complexity**: High
- **Dependencies**: T4.3
- **Description**:
  - Write Playwright test: Signup → Create Site → Deploy
  - Test: Login → Edit Content in CMS → Preview Updates
  - Test: Chat interaction → Code generation → Preview
  - Add visual regression tests for UI components
  - Set up CI pipeline to run E2E tests
- **Testing**:
  - Automated: Run `npx playwright test` - all tests pass
  - CI: Tests run on every PR
  - Manual: Review test coverage report

#### T4.8: Perform Security Audit (Auth, API, Data)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T1.6, T1.10
- **Description**:
  - Audit authentication flow for vulnerabilities
  - Test API endpoints for unauthorized access
  - Check for SQL injection, XSS, CSRF
  - Review RLS policies in Supabase
  - Implement rate limiting on API routes
- **Testing**:
  - Manual: Try accessing protected routes without auth
  - Manual: Test API with malicious payloads
  - Tool: Run OWASP ZAP scan
  - Manual: Review security checklist

#### T4.9: Optimize Performance (Lighthouse Score > 90)

- [ ] **Status**: TODO
- **Complexity**: Medium
- **Dependencies**: T4.7
- **Description**:
  - Run Lighthouse audit on platform and generated sites
  - Optimize images (use next/image)
  - Implement lazy loading for components
  - Minimize JavaScript bundle size
  - Add caching headers
- **Testing**:
  - Tool: Run Lighthouse, verify score > 90
  - Manual: Test page load speed on 3G network
  - Tool: Run WebPageTest for performance metrics

#### T4.10: Create User Onboarding Flow (First-time Experience)

- [ ] **Status**: TODO
- **Complexity**: Low
- **Dependencies**: T1.7, T2.8
- **Description**:
  - Add welcome screen after signup
  - Create interactive tutorial (highlight key features)
  - Add tooltips for important UI elements
  - Implement sample project creation
  - Add "Skip Tutorial" option
- **Testing**:
  - Manual: Sign up as new user, complete onboarding
  - Manual: Test "Skip Tutorial" flow
  - Playwright: E2E test onboarding completion

### Phase 4 Testing Checkpoint

**Manual Testing Checklist:**

- [ ] User can deploy site to Vercel with one click
- [ ] Deployed site is accessible at subdomain
- [ ] Export to ZIP works and site runs independently
- [ ] Analytics track key user events
- [ ] E2E tests cover critical user journeys
- [ ] Security audit passes (no critical issues)
- [ ] Lighthouse score > 90 on all pages
- [ ] Onboarding flow is smooth for new users

**Automated Tests:**

- [ ] Run full E2E test suite - all tests pass
- [ ] Run security scan - no vulnerabilities
- [ ] Run Lighthouse - all pages score > 90
- [ ] Run `turbo build` - production build succeeds
- [ ] Run load test - platform handles 50 concurrent users

**Exit Criteria:**

- ✅ Deployment to Vercel is reliable
- ✅ Exported sites run independently (no lock-in)
- ✅ All critical user flows are tested
- ✅ Security and performance meet standards
- ✅ MVP is ready for beta launch
- ✅ All Phase 4 tests pass

---

## Phase 5: Growth Features (Post-MVP)

**Duration:** 4-6 weeks
**Focus:** Version control, brand memory, analytics, visual editor

### Phase 5 Overview

These features will be implemented after MVP validation with real users. Prioritize based on user feedback and usage metrics.

#### Planned Features:

1. **Version Control System**
   - Git-like history for site changes
   - Restore previous versions
   - Compare versions side-by-side
   - Branch-like experimentation

2. **Brand Memory System**
   - Save brand colors, fonts, style preferences
   - Auto-apply to new projects
   - Brand style guide generation
   - Team-wide brand sharing

3. **Visual Editor (Click-to-Edit)**
   - Click any element to edit
   - Inline text editing
   - Drag-and-drop positioning
   - Style panel for visual changes

4. **Built-in Analytics Dashboard**
   - Page views, visitors, bounce rate
   - AI-powered insights
   - Conversion tracking
   - Custom event tracking

5. **Custom Domains**
   - Connect custom domains to sites
   - SSL certificate management
   - DNS configuration helper
   - Domain verification

6. **Team Collaboration**
   - Invite team members
   - Role-based permissions
   - Real-time co-editing
   - Comment system

7. **Template Marketplace**
   - Pre-built templates (Restaurant, Portfolio, etc.)
   - User-submitted templates
   - One-click template installation
   - Template ratings and reviews

---

## Risk Management

### Technical Risks

| Risk                           | Probability | Impact | Mitigation                                                        |
| ------------------------------ | ----------- | ------ | ----------------------------------------------------------------- |
| AI generates invalid code      | High        | High   | Implement validation layer, fallback templates, extensive testing |
| WebSocket scaling issues       | Medium      | High   | Railway built-in Redis supports pub/sub, or use Pusher/Ably       |
| Claude API rate limits         | Medium      | High   | Implement queuing, use Haiku for simple tasks, cache in Redis     |
| Cloudflare R2 rate limits      | Low         | Medium | Implement exponential backoff, batch operations                   |
| Railway service outages        | Low         | High   | Monitor Railway status, have backup deployment plan               |
| CMS schema conflicts           | Medium      | Medium | Validate schemas before generation, handle migrations             |
| R2 storage costs exceed budget | Low         | Medium | Implement file size limits, compress assets, cleanup old exports  |

### Business Risks

| Risk                        | Probability | Impact | Mitigation                                                |
| --------------------------- | ----------- | ------ | --------------------------------------------------------- |
| AI costs exceed revenue     | High        | High   | Track costs per user, optimize prompts, tier pricing      |
| Competitors copy features   | Medium      | Medium | Move fast, build community, focus on UX                   |
| Users don't convert to paid | High        | High   | Clear value in paid tier, free tier limits, user research |
| Generated sites have bugs   | High        | High   | Extensive testing, bug report system, quick fixes         |

---

## Cost Analysis & Comparison

### Infrastructure Costs (Monthly - 1000 Users)

**Railway vs Vercel + Supabase + Redis Cloud:**

| Service      | Railway Solution   | Separate Services | Savings |
| ------------ | ------------------ | ----------------- | ------- |
| **Hosting**  | $20 (includes all) | Vercel: $20       | -       |
| **Database** | Included           | Supabase: $25     | $25     |
| **Cache**    | Included           | Redis Cloud: $10  | $10     |
| **Total**    | **$20/month**      | **$55/month**     | **$35** |

**Cloudflare R2 vs AWS S3 (10GB storage, 1TB downloads):**

| Service | Storage | Requests | Egress    | Total      |
| ------- | ------- | -------- | --------- | ---------- |
| **R2**  | $0.15   | $1.00    | **$0** 🎉 | **$1.15**  |
| **S3**  | $0.23   | $1.00    | $90.00    | **$91.23** |

**Savings: $90/month on file storage alone!**

### MVP Monthly Cost Estimate

```
Railway Platform:         $20
Cloudflare R2:            $2  (20GB storage, 2TB downloads)
Claude API:               $50 (conservative estimate)
Domain:                   $1  (.com annual / 12)
-------------------------------------------
Total:                    $73/month

vs Original Stack:
Vercel + Supabase + Redis + S3 = $155/month
Savings: $82/month (53% cheaper)
```

### Scale Economics (10,000 users)

```
Railway:                  $150 (scaled plan)
Cloudflare R2:            $50  (500GB, 50TB)
Claude API:               $500 (with caching)
Additional Services:      $100 (monitoring, backups)
-------------------------------------------
Total:                    $800/month

Revenue at 10% conversion: $2,900/month (1000 x $29)
Gross Margin: 72%
```

---

## Success Metrics (MVP)

### Week 1-2 (Alpha Testing)

- 10 internal testers use the platform
- Each creates 2+ projects
- Collect qualitative feedback
- Fix critical bugs

### Week 3-4 (Beta Launch)

- 50 beta users signup
- 20 projects created
- 10 sites deployed to Vercel
- 5 sites exported (test no lock-in)

### Month 2-3 (Public Launch)

- 500 signups
- 200 projects created
- 50 paid conversions
- $1,500 MRR
- Lighthouse score > 90
- < 1% error rate

---

## MVP Checklist

### Before Launch

- [ ] All Phase 1-4 tasks completed
- [ ] E2E tests pass
- [ ] Security audit complete
- [ ] Performance optimized (Lighthouse > 90)
- [ ] User documentation written
- [ ] Terms of Service and Privacy Policy published
- [ ] Billing integration ready (Stripe)
- [ ] Support system set up (email/Discord)
- [ ] Landing page and marketing site live
- [ ] Beta user feedback incorporated

### Launch Day

- [ ] Deploy platform to production
- [ ] Announce on Product Hunt
- [ ] Post on Twitter/X, LinkedIn
- [ ] Email beta users
- [ ] Monitor error tracking (Sentry)
- [ ] Be ready for support requests

---

## Next Steps

1. **Review this plan** - Adjust tasks, timelines, or priorities as needed
2. **Set up development environment** - Follow Phase 1, Task 1.1
3. **Start tracking progress** - Use `/planUpdate T1.1 start` to begin
4. **Use `/planNext`** - Get AI recommendations for next tasks
5. **Test as you go** - Complete testing checklists after each phase

---

## Appendix: Testing Strategy Details

### Unit Testing (Jest)

- Test all utility functions
- Test tRPC procedures in isolation
- Test React components with React Testing Library
- Aim for 70% code coverage

### Integration Testing

- Test API routes with database
- Test AI → Parser → Code Generator flow
- Test WebSocket event delivery
- Test CMS integration

### E2E Testing (Playwright)

- Critical user journeys
- Cross-browser testing (Chrome, Firefox, Safari)
- Mobile responsive testing
- Visual regression testing

### Manual Testing

- Complete checklists after each phase
- Test on real devices (not just emulators)
- User acceptance testing with beta users
- Exploratory testing for edge cases

### Performance Testing

- Lighthouse audits (performance, accessibility, SEO)
- Load testing with Artillery or k6
- Monitor API response times
- Test with slow network (3G simulation)

---

## Appendix: Database Schema (Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL") // Railway auto-generates this
}

model User {
  id            String         @id @default(cuid())
  email         String         @unique
  passwordHash  String
  name          String?
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
  projects      Project[]
  uploads       UserUpload[]

  @@index([email])
}

model Project {
  id          String          @id @default(cuid())
  userId      String
  user        User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  name        String
  description String?
  status      String          @default("draft") // draft, generating, ready, deployed
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt
  files       GeneratedFile[]
  deployments Deployment[]

  @@index([userId])
  @@index([status])
}

model GeneratedFile {
  id         String   @id @default(cuid())
  projectId  String
  project    Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  filePath   String   // e.g. "app/page.tsx"
  r2Key      String   // e.g. "generated-sites/proj123/app/page.tsx"
  fileSize   Int
  mimeType   String?
  version    Int      @default(1)
  createdAt  DateTime @default(now())

  @@index([projectId])
  @@index([r2Key])
  @@unique([projectId, filePath, version])
}

model UserUpload {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  filename  String
  fileType  String   // image/png, image/jpeg, etc.
  r2Key     String   // e.g. "user-uploads/user456/images/logo.png"
  url       String   // Public URL (custom domain or R2 public URL)
  fileSize  Int
  width     Int?     // For images
  height    Int?     // For images
  createdAt DateTime @default(now())

  @@index([userId])
  @@index([r2Key])
}

model Deployment {
  id          String   @id @default(cuid())
  projectId   String
  project     Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  platform    String   // "vercel" | "railway" | "exported"
  url         String?  // Deployment URL
  status      String   @default("pending") // pending, building, success, failed
  errorLog    String?
  deployedAt  DateTime @default(now())

  @@index([projectId])
  @@index([status])
}

model SiteExport {
  id         String   @id @default(cuid())
  projectId  String
  r2Key      String   // e.g. "site-exports/proj123/site-1234567890.zip"
  url        String   // Signed URL (temporary)
  fileSize   Int
  expiresAt  DateTime // When signed URL expires
  createdAt  DateTime @default(now())

  @@index([projectId])
  @@index([expiresAt])
}
```

### Environment Variables (.env.example)

```env
# Database (Railway auto-generates)
DATABASE_URL="postgresql://..."

# Redis (Railway auto-generates)
REDIS_URL="redis://..."

# Cloudflare R2
R2_ACCOUNT_ID="your-account-id"
R2_ACCESS_KEY_ID="your-access-key-id"
R2_SECRET_ACCESS_KEY="your-secret-access-key"
R2_BUCKET_NAME="ai-cms-builder-files"
R2_PUBLIC_URL="https://files.yourdomain.com" # Optional custom domain

# Authentication
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000" # Change to Railway URL in production

# AI
CLAUDE_API_KEY="sk-ant-..."

# Optional: Vercel (for user site deployments)
VERCEL_ACCESS_TOKEN="..."

# Optional: Analytics
NEXT_PUBLIC_POSTHOG_KEY="..."
```

---

## Appendix: Cloudflare R2 Setup Guide

### Step 1: Create Cloudflare Account

1. Go to https://cloudflare.com
2. Sign up or log in
3. Navigate to **R2** from sidebar

### Step 2: Create R2 Bucket

1. Click "Create bucket"
2. Bucket name: `ai-cms-builder-files`
3. Location: Automatic (Cloudflare's global network)
4. Click "Create bucket"

### Step 3: Generate API Tokens

1. Go to R2 → **Manage R2 API Tokens**
2. Click "Create API Token"
3. Token name: `ai-cms-builder-production`
4. Permissions:
   - **Object Read & Write**
5. Apply to bucket: `ai-cms-builder-files`
6. Click "Create API Token"
7. **Copy and save:**
   - Access Key ID
   - Secret Access Key
   - Account ID (shown at top)

### Step 4: Configure Railway Environment Variables

1. Open Railway project dashboard
2. Click your service → **Variables** tab
3. Add the following:
   ```
   R2_ACCOUNT_ID=<your-account-id>
   R2_ACCESS_KEY_ID=<your-access-key>
   R2_SECRET_ACCESS_KEY=<your-secret-key>
   R2_BUCKET_NAME=ai-cms-builder-files
   ```

### Step 5: Test R2 Connection (Local)

```bash
# Create test file
node scripts/test-r2-upload.js
```

```javascript
// scripts/test-r2-upload.js
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';

const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

// Test upload
await r2.send(
  new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: 'test/hello.txt',
    Body: 'Hello from Railway!',
  })
);

console.log('✅ Upload successful!');

// Test download
const response = await r2.send(
  new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME,
    Key: 'test/hello.txt',
  })
);

const content = await response.Body.transformToString();
console.log('✅ Download successful:', content);
```

### Step 6: (Optional) Set Up Custom Domain

1. Go to R2 bucket settings
2. Click "Connect Domain"
3. Enter your domain: `files.yourdomain.com`
4. Add CNAME record to your DNS:
   ```
   files.yourdomain.com → <bucket-id>.r2.cloudflarestorage.com
   ```
5. Wait for DNS propagation (up to 24 hours)
6. Update `R2_PUBLIC_URL` in Railway env vars

### R2 Folder Structure

```
ai-cms-builder-files/
├── generated-sites/
│   ├── {projectId}/
│   │   ├── app/
│   │   ├── components/
│   │   └── ...
├── user-uploads/
│   └── {userId}/
│       ├── images/
│       └── assets/
└── site-exports/
    └── {projectId}/
        └── site-{timestamp}.zip
```

---

## Original Specification Analysis

**Source Document:** REACT_CMS_BUILDER_IDEA.md

### Key Requirements Extracted

1. AI-powered conversational site building (like Lovable)
2. Built-in CMS for non-technical users (Payload)
3. No vendor lock-in (export capability)
4. Real-time preview with WebSocket
5. One-click Vercel deployment
6. 8-10 week MVP timeline
7. Target 500 paying customers in Year 1

### Clarifications Made During Planning

- **MVP Features Selected:** AI Chat Builder, Real-time Preview, Auto-generated CMS, Deployment Options
- **Architecture:** Monorepo with Turborepo
- **Testing:** Jest + Playwright + Manual QA per phase
- **Infrastructure Changes:**
  - Database: Railway PostgreSQL (instead of Supabase - simpler setup)
  - Cache: Railway Redis (instead of Redis Cloud - integrated)
  - Storage: Cloudflare R2 (instead of AWS S3 - $0 egress fees)
  - Hosting: Railway (instead of Vercel - all-in-one solution)
  - Auth: NextAuth.js with Prisma (instead of Supabase Auth)

### MVP Scope Decisions

**Included in MVP:**

- Core AI chat builder
- Real-time preview
- Payload CMS auto-generation
- Vercel deployment
- Export to ZIP
- Basic authentication

**Deferred to Phase 5 (Post-MVP):**

- Version control with restore
- Brand memory system
- Visual click-to-edit
- Advanced analytics with AI insights
- Custom domains
- Team collaboration
- Template marketplace

### Notable Design Decisions

1. **Small Tasks:** Each task designed to take 2-8 hours, minimizing context switching
2. **Testing Checkpoints:** Comprehensive testing after each phase before proceeding
3. **Progressive Enhancement:** Build core value first, enhance later based on user feedback
4. **Cost Optimization:**
   - AI: Use Claude Haiku for simple tasks, Sonnet for complex generation
   - Storage: Cloudflare R2 with $0 egress fees (99% cheaper than S3 for downloads)
   - Infrastructure: Railway all-in-one ($20/mo vs $55/mo for separate services)
5. **Railway Benefits:**
   - Single dashboard for app, database, cache
   - Auto-generated connection strings
   - Simple deployment (git push → auto-deploy)
   - Built-in PostgreSQL backups
6. **File Storage Strategy:**
   - Database: Metadata only (file paths, sizes, R2 keys)
   - R2 Bucket: Actual files (generated code, user uploads, exports)
   - Separation allows easy scaling and cost control

---

**End of Project Plan**

_This plan will be updated as the project evolves. Use `/planUpdate` to track progress and `/planNext` for AI-powered task recommendations._
