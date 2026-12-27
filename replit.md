# WhatsNext — Student Career Guidance Website

## Overview
A comprehensive, completely free career guidance platform for Indian students (post-10th to full career). Features **140+ career paths** with full roadmaps pulled from PostgreSQL, a **real AI chatbot powered by OpenAI GPT-5.4** (via Replit AI integration), consultation booking with **PhonePe UPI payment** (₹99), admin dashboard, Google AdSense integration, and full SEO optimization.

## Architecture

### Monorepo Structure (pnpm workspaces)
- `artifacts/whatsnext/` — React + Vite frontend (served at `/`)
- `artifacts/api-server/` — Express API server (served at `/api`)
- `lib/api-client-react/` — Generated React Query hooks + custom fetch client
- `lib/api-spec/` — OpenAPI spec (source of truth for API contract)

### Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion |
| Backend | Express 5, Drizzle ORM, Zod validation |
| Database | PostgreSQL (Replit-managed) |
| AI | OpenAI GPT-5.4 via Replit AI Integration (no API key needed) |
| API Client | Orval-generated React Query hooks |
| Security | Helmet, CORS, express-rate-limit, 50kb body limit |
| Fonts | Inter (body) |
| Colors | Violet primary, Amber secondary |

## Pages
| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero with search, career categories, featured careers, CTA (₹99) |
| `/careers` | Careers Index | Filterable/searchable career grid — 140+ career paths |
| `/careers/:id` | Career Detail | Full roadmap steps, YouTube links, FAQs, ₹99 booking CTA |
| `/chat` | AI Guide | Real OpenAI GPT-5.4 chatbot — answers ANY question |
| `/book` | Book Session | ₹99 consultation booking with PhonePe UPI QR |
| `/about` | About | Mission, values, team — shows 140+ career paths, ₹99 session |
| `/admin` | Admin Dashboard | Password-protected; manage registrations with status filter |

## Database Schema
- `careers` — 140+ career entries (title, description, icon, category, salary, etc.)
- `roadmap_steps` — Ordered steps per career (phase, skills, duration)
- `youtube_links` — YouTube resources per career (2–4 links each)
- `faqs` — FAQs per career (2–4 Q&As each)
- `registrations` — Student consultation bookings

## Career Categories (140+ careers)
- **Technology**: Software Engineer, Data Scientist/AI, Cybersecurity, Cloud/DevOps, Mobile Dev, Product Manager, AR/VR Developer, AWS Cloud Architect, Azure Cloud Engineer, Blockchain Developer, Game Developer, and more
- **Medical**: Doctor (MBBS), Dentist, Nurse, Pharmacist, Physiotherapist, Radiologist, Veterinary Doctor, and more
- **Commerce**: CA, Company Secretary, Investment Banker, Actuary, Financial Analyst, Cost Accountant, and more
- **Management**: MBA Professional, HR Manager, Operations Manager, Supply Chain Manager, and more
- **Government**: IAS/Civil Services, Defence Officer, Bank PO, RBI Grade B, SSC CGL, and more
- **Law**: Lawyer/Advocate, Corporate Lawyer, Judge, Legal Advisor, and more
- **Engineering**: Civil, Mechanical, Architect, Aeronautical, Marine, Agricultural, Biomedical, Chemical, and more
- **Design**: UI/UX Designer, Fashion Designer, Animation/VFX, Graphic Designer, Interior Designer, and more
- **Media**: Digital Marketing, Journalist, Content Creator/YouTuber, Social Media Manager, and more
- **Education**: Teacher/Professor, School Principal, Education Consultant, and more
- **Science**: Psychologist, Biotechnologist, Data Analyst, Statistician, and more
- **Health**: Nutritionist, Physiotherapist, Public Health Officer, and more
- **Hospitality**: Hotel Management, Chef, Event Manager, Travel Consultant, and more
- **Aviation**: Pilot, Air Traffic Controller, Cabin Crew, and more
- **Sports**: Sports Manager, Physical Education Teacher, and more

## Key Configuration
- Configure ADMIN_SECRET_KEY on the server.
- **Consultation fee**: ₹99 (validated server-side, shown everywhere in UI)
- **AI Chat**: Real OpenAI GPT-5.4 via `AI_INTEGRATIONS_OPENAI_BASE_URL` + `AI_INTEGRATIONS_OPENAI_API_KEY` (auto-provisioned by Replit)
- Configure VITE_UPI_ID for booking payments.
- **Google AdSense**: Client ID `ca-pub-2870362276485169` (replace with real publisher ID for live earnings)
- **Rate limits**: Chat 15/min, Registrations 5/hr, Payments 10/hr, Global 300/15min
- **Trust proxy**: Enabled (`app.set("trust proxy", 1)`) for Replit's reverse proxy

## SEO Features
- Dynamic `<title>`, `<meta name="description">`, `<meta name="keywords">` on every page
- Open Graph and Twitter Card meta tags
- JSON-LD structured data (WebSite, Organization, FAQPage, Course schemas)
- Canonical URLs pointing to production domain
- `robots.txt` with sitemap reference
- `sitemap.xml` with all key pages
- `hreflang` alternates for en-in, en, x-default
- AdSense banner, sidebar, and inline ad placements

## API Routes
| Method | Path | Description |
|---|---|---|
| GET | `/api/careers` | List careers (search, category filters) |
| GET | `/api/careers/featured` | Featured careers |
| GET | `/api/careers/categories` | Career categories with counts |
| GET | `/api/careers/:id` | Career detail with roadmap, YouTube links, FAQs |
| POST | `/api/chat` | Real AI chat via OpenAI GPT-5.4 |
| POST | `/api/registrations` | Create booking |
| POST | `/api/payments/create-order` | Create PhonePe order |
| POST | `/api/payments/verify` | Verify PhonePe payment |
| GET | `/api/admin/stats` | Admin stats (requires `x-admin-key` header) |
| GET | `/api/admin/registrations` | List registrations (requires `x-admin-key` header) |
| PATCH | `/api/admin/registrations/:id/status` | Update registration (requires `x-admin-key` header) |

## Development Commands
```bash
# Seed database with 140+ careers + roadmaps + YouTube links + FAQs
pnpm --filter @workspace/api-server run seed

# Regenerate API client after OpenAPI spec changes
pnpm --filter @workspace/api-spec run codegen

# Full type check
pnpm run typecheck
```

## Workflows
- `artifacts/api-server: API Server` — Runs on port 8080
- `artifacts/whatsnext: web` — Runs on port 18771 (Vite dev server)

## Deployment Notes
- **Auto-seeding**: The API server automatically seeds the database on first startup if the careers table is empty. No manual seeding needed in production.
- **Production build**: Frontend builds to `artifacts/whatsnext/dist/public/`, served statically.
- **Database**: Production database is created automatically on first successful publish. Schema is pushed via post-merge script.

## Known Bugs Fixed
- Admin Select.Item empty string crash — fixed by using `value="all"` instead of `value=""`
- Admin status filter now correctly ignores filter when "All Statuses" selected
- Admin login password field now in a proper `<form>` tag (eliminates browser warning)
- Production database auto-seeding — server now checks if careers table is empty and auto-populates on startup
- Frontend build crash when `PORT`/`BASE_PATH` env vars missing — now uses sensible defaults
- API server crash when `PORT` env var missing — now defaults to 8080
- Accidental data wipe on server restart — seed script now only runs via explicit `--seed` flag
