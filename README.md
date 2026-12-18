# 🌍 Bizrib Tours — Safari Operations Management System

Bizrib Tours is a full-stack internal operations dashboard built for managing  tours and safari packages, guest reservations, SGR train add-ons, daily tour dispatches, and revenue analytics across Kenya.

Built with `React 18`, `TanStack Query (React Query)`, `Styled Components`, `Recharts`, and `Supabase`.

**🔗 Live Demo:** 

https://bizrib-tours.vercel.app

https://bizrib-tours.netlify.app

# ✨ Key Features

## 📊 Executive Dashboard & Analytics

- **Time-Range Filtering:** Filter all metrics dynamically across the `Last 7 days`, `Last 30 days`, or `Last 90 days`.
- **Real-Time KPI Cards:** Track `Total Bookings`, `Total Sales`, Active `On-Tour Trips`, and `Unpaid Tours` balances.
- **Today's Schedule (TodayActivity):** View daily guest arrivals and returning tours with guest `nationality flags`, `trip durations`, and one-click `Start` / `Complete` actions.
- **Interactive Data Visualizations:**
   - **Sales Area Chart:** Tracks daily `total sales` vs. optional `SGR extras sales` over time.
   - **Tour Duration Donut Chart:** Breaks down confirmed trips by length (`1 day` up to `21+ days`).

## 📅 Bookings & Tour Lifecycle Management

- **Server-Side Filtering, Sorting & Pagination:** Filter reservations by status (`All, Unconfirmed, On tour, Completed`), sort by start date or total price, and paginate smoothly with background page prefetching (`queryClient.prefetchQuery`).
- **Booking Detail View:** Inspect full guest profiles (passport number, nationality, email, observations), tour package details, and itemized pricing.
- **Tour Confirmation & SGR Add-On Flow (`/checkin/:bookingId`):** Confirm payment receipt and optionally add round-trip Standard Gauge Railway (SGR) train tickets (`sgrPrice × numGuests`) before dispatching guests onto a tour.
- **Tour Completion & Deletion:** Mark active `on-tour` trips as `completed` or delete bookings with confirmation modals.

## 🦁 Tour Routes Catalog

- **Full CRUD & Duplication:** Create, edit, duplicate, and delete Kenyan safari and adventure packages (e.g., Maasai Mara, Amboseli, Diani Beach, Tsavo, Samburu, Mt. Kenya) with Supabase Storage image uploads.
- **Client-Side Filtering & Sorting:** Filter routes by `discount` availability and sort alphabetically, by `regular price`, or by `maximum guest capacity`.

## ⚙️ Application Settings & Authentication

- **Staff Authentication & Route Protection:** Secured via Supabase Auth (`signInWithPassword, session verification, and ProtectedRoute guards`).
- **Staff Registration & Profile Management:** Register new staff accounts, update full names, upload user avatars to Supabase Storage, and change passwords.
- **Auto-Saving Settings:** Configure minimum/maximum tour days per booking, maximum guests per booking, and flat round-trip SGR ticket pricing (US$) with automatic onBlur persistence.
- **Dark Mode & Error Resilience:** System-aware Dark/Light theme persisted in localStorage, paired with a global React ErrorBoundary.

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite, React Router v6
- **State & Server Cache:** TanStack Query (React Query v5), React Context API
- **Styling:** Styled Components (transient props & CSS custom properties)
- **Forms & Validation:** React Hook Form
- **Charts & Dates:** Recharts, date-fns
- **Icons & Notifications:** React Icons (hi2), React Hot Toast
- **Backend & Database:** Supabase (PostgreSQL, Authentication, Row Level Security, Storage)
- **Deployment:** Vercel & Netlify

## 📁 Project Structure
```text
src/
├── context/            # DarkModeContext & useDarkMode hook
├── data/               # Sample Kenyan safari tours, guests, bookings & Uploader
├── features/
│   ├── authentication/ # Login, Logout, Signup, UserAvatar, Profile & Password forms
│   ├── bookings/       # BookingTable, BookingRow, BookingDetail, BookingDataBox
│   ├── check-in-out/   # CheckinBooking, CheckoutButton, TodayActivity, TodayItem
│   ├── dashboard/      # DashboardLayout, Stats, SalesChart, DurationChart
│   ├── settings/       # UpdateSettingsForm, useSettings, useUpdateSetting
│   └── tours/          # TourTable, TourRow, CreateTourForm, AddTour
├── hooks/              # Reusable hooks (useOutsideClick, useLocalStorageState, useMoveBack)
├── pages/              # Route-level page components
├── services/           # Supabase client & API modules (apiAuth, apiBookings, apiTours, apiSettings)
├── styles/             # GlobalStyles & theme CSS variables
└── ui/                 # Reusable compound & UI components (Modal, Table, Menus, Filter, SortBy, Pagination)
```

## 🚀 Getting Started


### 1. Prerequisites

- **Node.js** (v18+ recommended)
- A **Supabase** project with tours, bookings, guests, and settings tables plus tour-images and avatars storage buckets.

### 2. Installation

```git
clone https://github.com<your-username>/bizrib-tours.git
cd bizrib-tours
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory and add your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_anon_public_key
```

### 4. Run Locally
```git
npm run dev
```
Open http://localhost:5173 in your browser.

## 🗄️ Supabase Database Schema Overview


 **Tables &	Key Columns**
- **tours:**
	`id`, `created_at`, `name`, `maxCapacity`, `regularPrice`, `discount`, `description`, `image`
- **guests:**
	`id`, `created_at`, `fullName`, `email`, `nationality`, `passportNo`, `countryFlag`
- **bookings:**
	`id`, `created_at`, `startDate`, `endDate`, `numDays`, `numGuests`, `tourPrice`, `extrasPrice`, `totalPrice`, `status` (`unconfirmed` | `on-tour` | `completed`), `useSgr`, `isPaid`, `observations`, `tourId`, `guestId`
- **settings:**
	`id`, `minBookingLength`, `maxBookingLength`, `maxGuestsPerBooking`, `sgrPrice`


## 🌐 Deployment (Vercel & Netlify)

1. Push your repository to GitHub (ensure `vercel.json` and `netlify.toml` is included for React Router SPA rewrites).
2. Import the project into Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` under Project Settings → Environment Variables.
4. Deploy and whitelist your production domain under Supabase → Authentication → URL Configuration.
