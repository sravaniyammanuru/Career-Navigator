# WhatsNext Deployment Guide

Complete setup instructions for hosting WhatsNext on your own server or platform.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Variables](#environment-variables)
3. [Database Setup](#database-setup)
4. [OpenAI API Setup](#openai-api-setup)
5. [Payment Setup (PhonePe)](#payment-setup-phonpe)
6. [Local Development](#local-development)
7. [Production Deployment](#production-deployment)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

- **Node.js** 18+ and **pnpm** package manager
- **PostgreSQL** database (local or cloud: AWS RDS, Heroku, Railway, Supabase, Neon)
- **OpenAI API key** ($5–20/month budget recommended)
- **Google AdSense code** (already configured: `ca-pub-2870362276485169`)
- **PhonePe UPI ID** (replace placeholder in code)

---

## Environment Variables

Create a `.env.local` file in the **API server** directory (`artifacts/api-server/.env.local`):

```env
# Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@localhost:5432/whatsnext

# OpenAI API (for AI Chat)
AI_INTEGRATIONS_OPENAI_BASE_URL=https://api.openai.com/v1
AI_INTEGRATIONS_OPENAI_API_KEY=YOUR_OPENAI_KEY

# Session secret (for secure sessions)
SESSION_SECRET=your_random_secret_string_here_at_least_32_chars

# Optional: server port (defaults to 8080)
PORT=8080
```

### Environment Variable Details

| Variable | Where to Get | Required | Notes |
|----------|-------------|----------|-------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ Yes | Format: `postgresql://user:pass@host:port/dbname` |
| `AI_INTEGRATIONS_OPENAI_API_KEY` | OpenAI Platform | ✅ Yes | Get from https://platform.openai.com/api-keys |
| `AI_INTEGRATIONS_OPENAI_BASE_URL` | OpenAI (always this) | ✅ Yes | Always `https://api.openai.com/v1` |
| `SESSION_SECRET` | Generate random string | ✅ Yes | Use `openssl rand -base64 32` to generate |

---

## Database Setup

### Option 1: Local PostgreSQL (Development)

```bash
# Install PostgreSQL (if not already installed)
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql postgresql-contrib
# Windows: Download from https://www.postgresql.org/download/windows/

# Start PostgreSQL
# macOS: brew services start postgresql
# Ubuntu: sudo systemctl start postgresql
# Windows: Use pgAdmin GUI

# Create database
createdb whatsnext

# Update DATABASE_URL in .env.local
DATABASE_URL=postgresql://localhost/whatsnext
```

### Option 2: Cloud Database (Recommended for Production)

**Heroku Postgres (easiest):**
```bash
# Create free database on heroku.com
# Copy the DATABASE_URL from dashboard
DATABASE_URL=postgres://user:pass@ec2-xxx.amazonaws.com:5432/db_name
```

**Railway.app (recommended):**
```bash
# 1. Go to https://railway.app
# 2. Create new project → PostgreSQL
# 3. Copy PostgreSQL connection string
# 4. Set as DATABASE_URL
```

**Supabase (also recommended):**
```bash
# 1. Go to https://supabase.com
# 2. Create new project
# 3. Copy the connection string from project settings
DATABASE_URL=postgresql://postgres:password@db.xxxx.supabase.co:5432/postgres
```

**AWS RDS, Neon, or any PostgreSQL:**
- Get connection string in `postgresql://user:password@host:port/database` format
- Set as `DATABASE_URL`

### Running Database Migrations

```bash
# After setting DATABASE_URL, run:
pnpm --filter @workspace/api-server run seed

# This will:
# ✅ Create all tables (careers, roadmaps, YouTube links, FAQs, etc.)
# ✅ Seed 140+ career paths with complete data
# ✅ Populate roadmaps, learning paths, and resources
```

---

## OpenAI API Setup

### Step 1: Create OpenAI Account

1. Go to https://platform.openai.com/signup
2. Sign up (or log in if existing)
3. Verify email

### Step 2: Generate API Key

1. Click your profile → **API keys** (https://platform.openai.com/api-keys)
2. Click **+ Create new secret key**
3. Copy the key (you can't view it again, save it safely)
4. Add to `.env.local`:
   ```env
   AI_INTEGRATIONS_OPENAI_API_KEY=YOUR_OPENAI_KEY
   ```

### Step 3: Set Up Billing & Budget

1. Go to **Billing** → **Overview**
2. Set **usage limits** to avoid unexpected charges:
   - Recommended: ₹500–2000/month ($6–25)
   - Chat API costs: ~$0.001–0.005 per message

### Model Information

The app uses **GPT-4o** (or your configured model):
- **Speed:** Fast, suitable for chat
- **Cost:** ~$0.005 per 1K tokens
- **Quality:** Excellent for career guidance

If budget is tight, switch to **GPT-4o mini** (cheaper, still good quality):
```typescript
// In artifacts/api-server/src/routes/chat.ts line 57
model: "gpt-4o-mini", // Cheaper alternative
```

---

## Payment Setup (PhonePe)

### Current Configuration

The app uses **PhonePe UPI QR codes** for payments. Consultation fee: **₹99**

### To Update Your UPI ID:

1. **Get your PhonePe UPI ID** (format: `yourname@ybl` or `yourname@okhdfcbank`)
2. **Update in code:**
   - File: `artifacts/whatsnext/src/pages/book.tsx`
   - Find: `const UPI_ID = "whatsnext@ybl"`
   - Replace with: `const UPI_ID = "your-upi-id@ybl"`

3. **Generate your UPI QR code:**
   - Visit: https://www.qrserver.com/qr-code-generator/
   - URL format: `upi://pay?pa=yourname@ybl&pn=WhatsNext&am=99&tn=Career%20Consultation`
   - Copy the QR code image URL

### Payment Flow (Current)

1. User enters details (name, email, phone)
2. User scans QR code with PhonePe app
3. User enters UTR number (transaction ID)
4. Optional: Upload payment screenshot
5. Booking is registered (no backend payment verification yet)

### For Production (Optional Future Enhancement)

To verify payments automatically, integrate with PhonePe API:
- **PhonePe Business Account:** https://www.phonepe.com/business
- **API Documentation:** https://phonepe.readme.io/
- Implement webhook to verify UTR number

---

## Local Development

### 1. Install Dependencies

```bash
cd /path/to/whatsnext
pnpm install
```

### 2. Set Up Environment Variables

Create `.env.local` in `artifacts/api-server/`:
```env
DATABASE_URL=postgresql://localhost/whatsnext
AI_INTEGRATIONS_OPENAI_API_KEY=YOUR_OPENAI_KEY...
AI_INTEGRATIONS_OPENAI_BASE_URL=https://api.openai.com/v1
SESSION_SECRET=your_secret_here_at_least_32_chars
```

### 3. Run Database Migrations

```bash
pnpm --filter @workspace/api-server run seed
```

### 4. Start Development Servers

**Terminal 1 - API Server:**
```bash
pnpm --filter @workspace/api-server run dev
# Runs on http://localhost:8080/api
```

**Terminal 2 - Frontend:**
```bash
pnpm --filter @workspace/whatsnext run dev
# Runs on http://localhost:5173
```

**Terminal 3 - Design System (optional):**
```bash
pnpm --filter @workspace/mockup-sandbox run dev
```

### 5. Test Locally

- **Home page:** http://localhost:5173/
- **Careers:** http://localhost:5173/careers
- **AI Chat:** http://localhost:5173/chat
- **Book consultation:** http://localhost:5173/book
- **Admin dashboard:** http://localhost:5173/admin (password: `admin123`)

---

## Production Deployment

### Option 1: Vercel (Frontend Only)

**Best for:** Frontend-only deployment (requires separate backend)

```bash
# 1. Push code to GitHub
# 2. Go to https://vercel.com → Import project
# 3. Select artifacts/whatsnext folder
# 4. Add environment variables:
#    - BASE_URL=/  (or your domain)
# 5. Deploy
```

### Option 2: Railway (Recommended — Full Stack)

**Best for:** Complete app with database

```bash
# 1. Push code to GitHub
# 2. Go to https://railway.app
# 3. Create new project → GitHub repository
# 4. Add PostgreSQL plugin
# 5. Add two services:
#    - API server (artifacts/api-server)
#    - Frontend (artifacts/whatsnext)
# 6. Set environment variables for both
# 7. Deploy automatically
```

**Railway Setup:**
```bash
# In Railway dashboard:
# Service 1: API Server
- Build: pnpm --filter @workspace/api-server run build
- Start: node dist/index.js
- Env vars: DATABASE_URL, OPENAI_KEY, SESSION_SECRET
- Port: 8080

# Service 2: Frontend
- Build: pnpm --filter @workspace/whatsnext run build
- Start: npm run preview
- Env vars: VITE_API_URL=https://your-api.railway.app
- Port: 5173
```

### Option 3: Docker (Any Cloud)

Create `Dockerfile` in project root:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy everything
COPY . .

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build
RUN pnpm run build

# Seed database
RUN pnpm --filter @workspace/api-server run seed

# Start API
EXPOSE 8080
CMD ["pnpm", "--filter", "@workspace/api-server", "run", "start"]
```

Then deploy to AWS ECS, Google Cloud Run, Heroku, DigitalOcean, etc.

### Option 4: Self-Hosted VPS (AWS EC2, DigitalOcean, etc.)

```bash
# 1. SSH into server
ssh root@your-server-ip

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 3. Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# 4. Clone repository
git clone https://github.com/yourusername/whatsnext.git
cd whatsnext

# 5. Install pnpm & dependencies
npm install -g pnpm
pnpm install --frozen-lockfile

# 6. Create .env files
# artifacts/api-server/.env.local
# artifacts/whatsnext/.env.local

# 7. Seed database
pnpm --filter @workspace/api-server run seed

# 8. Build production
pnpm run build

# 9. Use PM2 or systemd to run services
npm install -g pm2

# API Server
pm2 start "pnpm --filter @workspace/api-server run start" --name "whatsnext-api"

# Frontend (with reverse proxy Nginx)
# Configure Nginx to serve dist folder & proxy /api to :8080
```

---

## Environment Variables by Platform

### Vercel
Dashboard → Settings → Environment Variables → Add:
```
DATABASE_URL
AI_INTEGRATIONS_OPENAI_API_KEY
AI_INTEGRATIONS_OPENAI_BASE_URL
SESSION_SECRET
```

### Heroku
```bash
heroku config:set DATABASE_URL=postgresql://...
heroku config:set AI_INTEGRATIONS_OPENAI_API_KEY=YOUR_OPENAI_KEY...
heroku config:set SESSION_SECRET=your_secret_here
```

### Railway
Dashboard → Project → Add Service → Environment Variables

### Docker / Self-Hosted
Create `.env` file or use:
```bash
export DATABASE_URL=postgresql://...
export AI_INTEGRATIONS_OPENAI_API_KEY=YOUR_OPENAI_KEY...
```

---

## Troubleshooting

### "AI Chat not responding"
```
❌ Problem: Chat says "service unavailable"
✅ Solution:
1. Check DATABASE_URL is correct
2. Check OPENAI_API_KEY is valid
3. Check OpenAI account has remaining credits
4. Check OPENAI_BASE_URL = https://api.openai.com/v1
5. Test with: curl -X POST http://localhost:8080/api/chat \
   -H "Content-Type: application/json" \
   -d '{"message":"Hello","conversationHistory":[]}'
```

### "Database connection failed"
```
❌ Problem: Error connecting to PostgreSQL
✅ Solution:
1. Check DATABASE_URL format: postgresql://user:pass@host:port/db
2. Check PostgreSQL is running: psql --version
3. Check credentials are correct
4. Test connection: psql $DATABASE_URL
5. If cloud DB, check firewall/security groups allow your IP
```

### "Payment QR code not showing"
```
❌ Problem: QR code blank on booking page
✅ Solution:
1. Check UPI_ID in artifacts/whatsnext/src/pages/book.tsx
2. Check internet connection
3. Clear browser cache
4. Test QR with: https://www.qrserver.com/qr-code-generator/
   URL: upi://pay?pa=yourname@ybl&pn=WhatsNext&am=99
```

### "Admin login not working"
```
❌ Problem: Can't log in to admin dashboard
✅ Solution:
1. Default password: admin123
2. Check you're sending x-admin-key header
3. Password stored in: artifacts/api-server/src/routes/admin.ts
4. Change password by editing that file
```

### "Deployment fails / builds stuck"
```
❌ Problem: pnpm install or build times out
✅ Solution:
1. Try: pnpm install --frozen-lockfile --prefer-offline
2. Clear cache: pnpm store prune
3. Check disk space: df -h
4. Increase build timeout in your platform settings
```

---

## Admin Access

**Admin Dashboard:** http://your-domain/admin

**Default credentials:**
- Password: `admin123`
- Header: `x-admin-key: admin123`

**Admin features:**
- View all bookings and registrations
- View revenue (₹99 per consultation)
- View payment UTR numbers
- Export data

**Change password:**
1. Edit `artifacts/api-server/src/routes/admin.ts`
2. Find line with `admin123`
3. Replace with new password
4. Rebuild and redeploy

---

## Support & Updates

- **WhatsNext GitHub:** [your-repo-here]
- **Report issues:** Create GitHub issue
- **Update careers:** Edit `artifacts/api-server/src/seed.ts` and re-run `pnpm --filter @workspace/api-server run seed`

---

**Last Updated:** May 2026
**WhatsNext Version:** 1.0.0

