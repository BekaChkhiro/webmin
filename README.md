# AI Website Builder with Built-in CMS

> "Build with AI. Edit without code. Own everything."

A modern AI-powered website builder that combines conversational AI interface with a built-in CMS for non-technical content editing. Users can export and self-host their sites, ensuring no vendor lock-in.

## Project Structure

This is a Turborepo monorepo containing:

### Apps

- **`apps/platform`** - Main SaaS platform (Next.js 14)
- **`apps/site-template`** - Base template for generated sites (Next.js 14)
- **`apps/docs`** - Documentation site

### Packages

- **`packages/ui`** - Shared UI components
- **`packages/cms-generator`** - Payload CMS schema generator
- **`packages/ai-engine`** - Claude API integration & prompts
- **`packages/code-generator`** - React/Next.js code generation
- **`packages/config`** - Shared configs (TypeScript, ESLint, etc.)

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Installation

```bash
# Install dependencies
pnpm install

# Run all apps in development mode
pnpm dev

# Build all apps and packages
pnpm build

# Run linting
pnpm lint

# Run tests
pnpm test
```

### Development

```bash
# Run specific app
cd apps/platform
pnpm dev

# Run specific package tests
cd packages/ui
pnpm test
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Monorepo**: Turborepo
- **Package Manager**: pnpm
- **AI**: Claude API (Anthropic)
- **Database**: Railway PostgreSQL with Prisma
- **Cache**: Railway Redis
- **Storage**: Cloudflare R2
- **CMS**: Payload CMS (embedded in generated sites)

## Documentation

See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for detailed implementation plan and architecture.

## License

Private - All Rights Reserved
