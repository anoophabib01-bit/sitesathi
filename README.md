# SiteSathi — Construction Management App

A WhatsApp-first construction management app for Indian builders, contractors, and real-estate developers.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **WhatsApp**: WhatsApp Business API (Meta)
- **PDF**: jsPDF
- **Payments**: UPI integration (ready)

## Setup

### 1. Clone & install
```bash
cd sitesathi
npm install
```

### 2. Supabase setup
1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor → paste contents of `supabase/schema.sql` → Run
3. Copy your project URL and anon key from Settings → API
4. Create `.env` file:
```bash
cp .env.example .env
```
5. Fill in your Supabase credentials

### 3. WhatsApp Business API setup
1. Create a Meta Business account at [business.facebook.com](https://business.facebook.com)
2. Add WhatsApp product to your app
3. Get your Phone Number ID, Access Token, and Business Account ID
4. Add them to `.env`

### 4. Run
```bash
npm run dev
```

## Features

- **Onboarding**: 3-step WhatsApp number setup
- **Dashboard**: Home with quick stats and feature grid
- **Attendance**: Log workers by type with +/- counters
- **Material Requests**: Request materials → send for owner approval
- **Delivery Count**: Log bags received vs challan, damaged tracking
- **Stock Tracking**: Per-floor material inventory
- **Daily Reports**: Photo progress updates
- **Labour Bills**: Auto-generated from attendance with TDS calculation
- **Subcontractor Bills**: Create, track, download PDFs
- **WhatsApp Integration**: All notifications sent via WhatsApp Business API
- **PDF Generation**: Labour bills & subcontractor bills downloadable
- **Dark Mode**: Toggle in dashboard

## File Structure

```
sitesathi/
├── src/
│   ├── App.jsx              # All screens
│   ├── index.css            # Tailwind + dark mode
│   ├── main.jsx             # Entry point
│   ├── lib/
│   │   ├── supabase.js      # Supabase + WhatsApp API client
│   │   └── pdf.js           # PDF generation
│   └── hooks/
│       └── useDarkMode.js   # Dark mode toggle
├── supabase/
│   └── schema.sql           # Database schema
├── .env.example
└── package.json
```

## Google Drive

Folder: **SiteSathi** (to be created by user)
- All project files at: `C:\Users\Admin\Documents\Default Project\sitesathi\`
- Supabase schema: `sitesathi/supabase/schema.sql`
- Environment config: `sitesathi/.env.example`

## Next Steps

1. Create Supabase project and run schema.sql
2. Configure WhatsApp Business API
3. Wire up authentication
4. Add image upload for delivery photos
5. Add payment gateway (UPI)
6. Deploy to Vercel + Railway
