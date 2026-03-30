# PencilWebs v1.2 — Digital Agency Platform

> A full-stack, multi-tenant digital agency platform built with Next.js 14, TypeScript, PostgreSQL, and Stripe.

![PencilWebs](https://img.shields.io/badge/PencilWebs-v1.2-6366f1?style=for-the-badge) ![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=for-the-badge) ![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge)

---

## ✨ Features

### Public Marketing Site
- Premium dark-themed landing page with glassmorphism design
- Animated hero, services grid, portfolio showcase, pricing tiers
- Lead capture form with CRM integration
- Mobile-responsive navigation

### Authentication & Authorization
- NextAuth.js v5 with JWT sessions
- OAuth providers (Google, GitHub) + email/password
- Role-based access control (Admin → Employee → Client → Lead)
- Protected routes with middleware

### Client Dashboard Portal
- **Dashboard** — Stats, activity feed, quick actions, project progress
- **Projects** — Filterable card grid with progress tracking
- **Tasks** — 4-column Kanban board (TODO → In Progress → In Review → Done)
- **Invoices** — Revenue stats, searchable table, status filters
- **Files** — Drag-drop upload, grid/list views, storage metrics
- **AI Jobs** — Submit content/image/code/chat tasks, track status
- **Team** — Invite members, manage roles, view activity
- **Settings** — Profile, notifications, security, billing, theme picker
- **Admin** — System health, audit log, organization management

### Backend & Integrations
- REST API with Zod validation and error handling
- Stripe Checkout + webhook handler for payments
- S3 presigned URLs for file uploads
- Resend email service (5 branded templates)
- AI job processing engine (ready for LLM integration)
- Rate limiting, CSRF protection, content security policy

---

## 🏗️ Architecture

```
src/
├── app/
│   ├── page.tsx                    # Public landing page
│   ├── login/page.tsx              # Login
│   ├── register/page.tsx           # Registration
│   ├── dashboard/
│   │   ├── layout.tsx              # Dashboard layout (sidebar + topbar)
│   │   ├── page.tsx                # Main dashboard
│   │   ├── projects/page.tsx       # Projects management
│   │   ├── tasks/page.tsx          # Kanban task board
│   │   ├── invoices/page.tsx       # Invoice tracking
│   │   ├── files/page.tsx          # File management
│   │   ├── ai-jobs/page.tsx        # AI automation
│   │   ├── team/page.tsx           # Team management
│   │   ├── settings/page.tsx       # User settings
│   │   └── admin/page.tsx          # Admin panel
│   └── api/
│       ├── auth/[...nextauth]/     # Auth handler
│       ├── auth/register/          # Registration
│       ├── leads/                  # Lead capture
│       ├── projects/               # Projects CRUD
│       ├── tasks/                  # Tasks CRUD
│       ├── invoices/               # Invoices CRUD
│       ├── ai-jobs/                # AI job processing
│       ├── checkout/               # Stripe checkout
│       ├── files/presign/          # S3 upload URLs
│       └── webhooks/stripe/        # Payment webhooks
├── lib/
│   ├── auth.ts                     # NextAuth configuration
│   ├── db.ts                       # Prisma client singleton
│   ├── rbac.ts                     # Role-permission matrix
│   ├── validators.ts               # Zod schemas
│   ├── stripe.ts                   # Stripe SDK client
│   ├── s3.ts                       # AWS S3 client
│   ├── email.ts                    # Resend email service
│   ├── security.ts                 # Rate limiting, CSRF, headers
│   ├── ai-engine.ts                # AI job processor
│   └── utils.ts                    # Utility functions
├── components/
│   └── providers.tsx               # Session provider
├── types/
│   └── next-auth.d.ts              # Type extensions
└── middleware.ts                    # Route protection
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm or yarn

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in your credentials:

```env
# Database
DATABASE_URL="postgresql://user:pass@localhost:5432/pencilwebs"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OAuth (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# Stripe
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""

# AWS S3
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
AWS_REGION=""
AWS_S3_BUCKET=""

# Email (Resend)
RESEND_API_KEY=""
FROM_EMAIL=""

# Redis (for job queues)
REDIS_URL=""
```

### 3. Setup Database

```bash
npx prisma generate
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📊 Database Schema

20+ models with multi-tenant isolation via `organizationId`:

| Model | Purpose |
|-------|---------|
| User | Authentication and profiles |
| Organization | Multi-tenant isolation |
| Project | Project management |
| Task | Task tracking (Kanban) |
| Invoice | Billing and payments |
| Payment | Payment records |
| Lead | CRM lead tracking |
| Contract | Client contracts |
| File | File/asset management |
| AIJob | AI automation jobs |
| AuditLog | Activity tracking |

---

## 🔐 Security

- **Authentication**: NextAuth.js v5 with JWT
- **RBAC**: Role-permission matrix enforcement
- **Rate Limiting**: Per-IP request throttling
- **CSRF**: Token-based protection
- **Headers**: CSP, HSTS, X-Frame-Options, XSS Protection
- **Input Validation**: Zod schema validation on all endpoints
- **Password**: bcrypt hashing with strength requirements
- **Multi-tenancy**: Organization-scoped data isolation

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js v5 |
| Payments | Stripe |
| Storage | AWS S3 |
| Email | Resend |
| Styling | CSS Variables + Glassmorphism |
| Validation | Zod |

---

## 📝 License

MIT © PencilWebs
