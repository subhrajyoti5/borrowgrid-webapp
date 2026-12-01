# BorrowGrid - Peer-to-Peer Rental Marketplace

**Tagline:** Borrow what you need. Lend what you don't.

A production-minded peer-to-peer rental marketplace for borrowing and lending physical goods in the KIIT University and Patia, Bhubaneswar community.

## Project Status: Phase 1 Complete

### What's Included (Phase 1)

- ✅ Next.js 14 with App Router
- ✅ Responsive design system (desktop & mobile)
- ✅ Monochrome visual identity (Manrope typography)
- ✅ Global navigation (desktop & mobile)
- ✅ Hero landing section
- ✅ Categories preview
- ✅ Footer
- ✅ Tailwind CSS with custom design tokens
- ✅ Page stubs for upcoming features

### Quick Start

```bash
# Install dependencies
npm install

# Run development server (port 3001)
npm run dev

# Open http://app.borrowgrid.subhr.in in your browser
```

### Project Structure

```
webapp/
├── public/                      # Static assets
├── src/
│   ├── app/                     # Next.js App Router pages
│   │   ├── auth/               # Authentication routes (Phase 3)
│   │   ├── search/             # Search functionality (Phase 2)
│   │   ├── explore/            # Explore listings (Phase 2)
│   │   ├── categories/         # Category browsing (Phase 2)
│   │   ├── register/           # User registration (Phase 3)
│   │   ├── login/              # User login (Phase 3)
│   │   ├── dashboard/          # User dashboard (Phase 3)
│   │   ├── list-item/          # Listing creation (Phase 4)
│   │   ├── messages/           # Messaging (Phase 6)
│   │   ├── auth/               # Legacy auth routes (redirect)
│   │   ├── layout.js           # Root layout
│   │   ├── page.js             # Homepage
│   │   └── globals.css         # Global styles
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.js    # Desktop & mobile nav
│   │   │   └── Footer.js        # App footer
│   │   │
│   │   └── marketplace/
│   │       ├── Hero.js          # Hero section
│   │       └── CategoriesPreview.js
│   │
│   ├── features/                # Feature modules (coming soon)
│   ├── lib/                     # Utilities & helpers (coming soon)
│   └── config/                  # Configuration (coming soon)
│
├── prisma/                      # Database schema (Phase 4+)
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind & design tokens
├── postcss.config.js           # PostCSS configuration
├── jsconfig.json               # Path aliases
├── .env.example                # Environment variables template
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Design System

### Monochrome Color Palette

| Purpose | Color | Hex |
|---------|-------|-----|
| Pure white | - | #FFFFFF |
| Warm white | - | #FAFAF8 |
| Off-white | - | #F7F7F5 |
| Light grey | - | #EAEAE7 |
| Border grey | - | #DDDDDA |
| Mid grey | - | #BDBDB8 |
| Muted grey | - | #777773 |
| Charcoal | - | #3A3A38 |
| Near black | - | #222222 |
| Black | - | #000000 |

### Typography

- **Font Family:** Manrope (available via Google Fonts)
- **Font Weights:** 200, 300, 400, 500, 600, 700, 800

### UI Components

- Black primary buttons (`btn-primary`)
- White secondary buttons with borders (`btn-secondary`)
- Pill-shaped search controls (`rounded-pill`)
- Rounded image containers (`rounded-xl`)
- Subtle borders and shadows

## Development Phases

### Phase 1: Foundation ✅
- Project structure
- Design system
- Navigation & footer
- Global layouts

### Phase 2: Marketplace Interface (Coming Soon)
- Search functionality
- Category browsing
- Listing cards
- Listing detail pages

### Phase 3: Authentication (Coming Soon)
- Sign up & sign in
- Google OAuth
- Session management
- User profiles

### Phase 4: Listing Management (Coming Soon)
- Create listings
- Upload images (Cloudflare R2)
- Edit listings
- Manage pricing & availability

### Phase 5: Booking System (Coming Soon)
- Booking requests
- Accept/reject flows
- Date availability
- Booking status tracking

### Phase 6: Messaging & Verification (Coming Soon)
- Private in-app messaging
- Pickup/return verification
- Condition photos

### Phase 7: Payments (Coming Soon)
- Payment provider integration
- Deposits & commissions
- Refunds & payouts

## Technology Stack

- **Framework:** Next.js 14
- **React Version:** 18
- **Styling:** Tailwind CSS
- **Font:** Manrope (Google Fonts)
- **Icons:** Lucide React
- **Language:** JavaScript (no TypeScript)
- **Database:** PostgreSQL + Prisma (Phase 4+)
- **Storage:** Cloudflare R2 (Phase 4+)
- **Authentication:** NextAuth (Phase 3+)

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values as features are implemented.

## Development Notes

- No TypeScript, no unnecessary microservices
- Modular monolithic architecture
- Server components preferred where appropriate
- Mobile-first responsive design
- Premium marketplace UX (Airbnb-inspired, monochrome)
- All demo content clearly marked
- Never fabricate user data or reviews

## Next Steps

Waiting for review before proceeding to Phase 2 (Marketplace Interface).

## License

Proprietary - BorrowGrid 2024
