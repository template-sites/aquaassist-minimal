# AquaAssist

Pool service management software for independent pool cleaning professionals and small teams.

## What It Does

AquaAssist helps pool service businesses:

- **Manage pool owners and their pools** - Track customer info, pool details (type, equipment, gate codes), and service history
- **Schedule service visits** - Weekly, biweekly, or one-time pool maintenance appointments
- **Optimize routes** - Plan daily routes for technicians to minimize drive time
- **Log service reports** - Record water chemistry readings, chemicals added, tasks completed, and before/after photos
- **Track technicians** - Manage team members, certifications, and locations
- **Handle billing** - Generate invoices, track payments, manage overdue accounts
- **Capture leads** - Collect inquiries from website, convert to customers
- **Build marketing website** - Simple site builder for the business

## Target Users

- Solo pool technicians managing their own route
- Small pool service companies with 2-5 technicians
- Pool service business owners who want to grow

## Industry Terms

- "Service Visit" = A scheduled pool cleaning/maintenance appointment
- "Pool Owner" = The customer who owns the pool
- "Technician" = The person who cleans/services pools
- "Service Log" = Record of what was done during a visit (readings, chemicals, photos)

## Tech Stack

- Next.js 14 + TypeScript
- PostgreSQL + Prisma
- tRPC API
- NextAuth.js
- Stripe payments
- Tailwind CSS

## Database Schema

See `prisma/schema.prisma` for all models:

- User, Business, BusinessMember (auth & multi-tenant)
- Customer, Pool (client management)
- Service, ServiceVisit, ServiceLog (scheduling & logging)
- Route, Technician (operations)
- Invoice (billing)
- Lead (sales)
- Site (marketing)

## API

tRPC routers in `server/routers/`:

- pool, customer, service
- serviceVisit, serviceLog
- route, technician
- invoice, lead, site

## Setup

```bash
npm install
npm run db:generate
npm run db:push
npm run dev
```
