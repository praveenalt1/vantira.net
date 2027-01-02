# Vantira Admin Dashboard

Complete **CRUD** Admin Dashboard for **Vantira** (`vantira.net`), styled with the exact Vantira colour palette (`#B8E93E` Limevolt, `#1C1D1B` Ink, `#EFEFED` Alabaster) and integrated with **Firebase Authentication**, **Google Sign-In**, **Firebase Analytics**, and **Firestore**.

## Features Included

- **Authentication (Admin Role)**
  - Login page (`/login`) with Email/Password + **Google Sign-In**
  - Sign Up page (`/signup`) with Email/Password + **Google Sign-Up**
  - Forgot Password page (`/forgot-password`) with Firebase reset email flow
  - Protected routes — all authenticated users receive **Admin** role with full CRUD privileges
- **Complete CRUD Modules**
  - **Overview** (`/overview`): KPI cards, interactive Recharts graphs, upcoming work orders, recent activity feed, and one-click sample data loader
  - **Assets Registry** (`/assets`): Create, view details, edit, delete, search, filter, and CSV export
  - **Maintenance & Work Orders** (`/maintenance`): Full CRUD, status filter tabs, quick mark-complete, priority badges, and CSV export
  - **Inspections** (`/inspections`): Card grid CRUD with condition health score bars, findings documentation, and CSV export
  - **Failure Tracking** (`/failures`): Incident CRUD, downtime totals, quick mark-resolved, root cause analysis, and CSV export
  - **Team & Roles** (`/team`): Roster CRUD with role filters, contact details, and CSV export
  - **Reports & Audit Log** (`/reports`): Printable executive reliability report, charts, and searchable CRUD activity audit trail
  - **My Profile** (`/profile`): Edit display name, photo URL, organization, department, job title, phone, location, bio, copy Firebase UID, send password reset email, and sign out
- **Resilient Data Sync**
  - Connects to **Cloud Firestore** real-time listeners when available
  - Automatically falls back to browser `localStorage` persistence with realistic demo records if Firestore is not yet enabled or rules are restricted, so every CRUD operation always works smoothly

## Quick Start

```bash
cd Dashboard
npm install
npm run dev
```

Runs on `http://localhost:5174`.

## Firebase Console Checklist (`altitude-projects-6a04b`)

1. Go to **Firebase Console → Authentication → Sign-in method**
   - Enable **Email/Password**
   - Enable **Google**
2. Go to **Firebase Console → Firestore Database**
   - Create a database (in test mode or with authenticated read/write rules) for live cloud sync across devices.
