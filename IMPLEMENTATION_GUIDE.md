# MediCare - Complete Setup & Implementation Guide

## Project Overview

**MediCare** is a full-featured clinic appointment booking system built with Next.js 14+, TypeScript, Tailwind CSS, MongoDB, and implementing all 5 required feature requirements.

### ✅ All 5 Required Features Implemented

1. **Search, Filter & Sort** - `/appointments` page with multi-criteria filtering
2. **Role-Based Access** - User vs Admin roles with protected routes
3. **Advanced Forms** - React Hook Form + Zod validation with error handling
4. **Optimized Data Handling** - Pagination (10 items/page) with query params
5. **Reusable Architecture** - Custom hooks, modular components

---

## 📋 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create `.env.local`:

```env
NEXT_PUBLIC_MONGO_URI=mongodb://localhost:27017/clinic-appointments
JWT_SECRET=your_secure_secret_key
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 3. Start Development

```bash
npm run dev
```

Visit http://localhost:3000

---

## 🏗️ Architecture Overview

### Pages

- **`/`** - Home with marketing content
- **`/register`** - User registration
- **`/login`** - User login
- **`/appointments`** - User's appointments (with search/filter/sort)
- **`/admin`** - Admin dashboard (appointments + users management)

### API Routes

```
/api/auth/
  ├── register (POST) - Create user account
  ├── login (POST) - Authenticate user
  ├── logout (POST) - Clear session
  └── me (GET) - Get current user

/api/appointments/
  ├── route.ts (GET, POST) - List & create appointments
  └── [id]/route.ts (GET, PATCH, DELETE) - Single appointment operations

/api/users/
  ├── route.ts (GET) - List all users (admin)
  └── [id]/route.ts (GET, PATCH) - User details & role update
```

### Components (Reusable)

- **UI**: Button, Card, FormInput, FormSelect, FormTextarea
- **Features**: AppointmentCard, Pagination, Navbar, Loading, EmptyState
- **Modals**: BookingModal
- **Admin**: AdminAppointments, AdminUsers

### Custom Hooks

- `useAuth()` - Auth state management with SWR
- `useAppointments()` - Fetch appointments with filtering
- `useBookingForm()` - Handle appointment booking
- `useAppointmentActions()` - Update/delete appointments

### Utilities

- `lib/db.ts` - MongoDB connection pooling
- `lib/auth.ts` - JWT generation/verification, cookie management
- `lib/api.ts` - Standardized API response helpers
- `lib/utils.ts` - Date formatting, UI helpers

---

## 🔑 Key Implementation Details

### Feature 1: Search, Filter & Sort ✅

**Location**: `/src/app/appointments/page.tsx`

```typescript
// Query Parameters
- doctorName: Search by doctor name (case-insensitive)
- status: Filter by "pending" | "confirmed" | "cancelled"
- sortBy: "createdAt" | "date" | "doctorName"
- sortOrder: "asc" | "desc"
- page, pageSize: Pagination

// UI Components
<FormInput /> - Search by doctor
<FormSelect /> - Status filter
<FormSelect /> - Sort field
<FormSelect /> - Sort order
<Pagination /> - Page navigation
```

### Feature 2: Role-Based Access ✅

**Location**: `middleware.ts`, `/src/lib/auth.ts`, API routes

```typescript
// User Roles
- "user": Can only manage own appointments
- "admin": Can manage all appointments and users

// Protection Methods
1. Middleware: Redirects unauthorized access
2. API Authorization: userId verification in routes
3. Component Guards: useAuth() hook checks role
```

### Feature 3: Advanced Forms ✅

**Location**: `/src/app/appointments/page.tsx`, `/src/components/BookingModal.tsx`

```typescript
// Technologies
- react-hook-form: Form state management
- zod: Schema validation
- react-hot-toast: User feedback
- Custom FormInput components: Reusable with error display

// Validation
- Email format
- Password strength (6+ chars)
- Date in future
- Phone number (10+ digits)
- Real-time error display
```

### Feature 4: Optimized Data Handling (Pagination) ✅

**Location**: `/src/app/api/appointments/route.ts`

```typescript
// Pagination Implementation
- pageSize: 10 items per page
- Query params: page, pageSize, status, doctorName, sortBy, sortOrder
- Database: Efficient skip/limit with indexes
- Response: Includes pagination metadata (total, page, pageSize, totalPages)

// Frontend Usage
<Pagination /> - Shows page buttons, next/prev
- Automatic refetch on page change
- URL query params preserved
```

### Feature 5: Reusable Architecture ✅

**Location**: All components, hooks, and utilities

```typescript
// Custom Hooks
useAuth() - Manages authentication state with SWR
useAppointments() - Fetchespaginatedappointments with filters
useBookingForm() - Handles booking form submission
useAppointmentActions() - Update and delete appointments

// Component Architecture
- Base: Button, Card, FormInput (with variants)
- Composite: AppointmentCard, Pagination
- Feature: BookingModal, AdminAppointments, AdminUsers
- Layout: Navbar (with responsive menu)

// All Follow DRY Principle
- No duplicate code
- Props-based customization
- Consistent styling with Tailwind
```

---

## 🔐 Authentication Flow

### Registration

1. User submits form with validation
2. API validates with Zod schema
3. Password hashed with bcryptjs (10 rounds)
4. User created in MongoDB
5. Redirect to login

### Login

1. User submits email + password
2. API finds user and compares password
3. JWT token generated with userId, email, role
4. Token stored in HTTP-only cookie
5. User redirected to appointments

### Session Verification

1. On page load, useAuth() calls `/api/auth/me`
2. Middleware verifies cookie token
3. getCurrentUser() extracts JWT payload
4. User state updated in React
5. Protected routes check authentication

### Logout

1. API clears HTTP-only cookie
2. SWR cache invalidated
3. User redirected to home
4. All protected routes redirect to login

---

## 📊 Database Schema

### User Collection

```typescript
{
  _id: ObjectId
  email: string (unique, required, validated)
  password: string (hashed, required)
  firstName: string (required, trimmed)
  lastName: string (required, trimmed)
  phone: string (required, validated: /^\d{10,}$/)
  role: enum ["user", "admin"] (default: "user")
  createdAt: Date
  updatedAt: Date
}
```

### Appointment Collection

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User, required, indexed)
  doctorName: string (required, trimmed)
  date: string (ISO 8601, required, indexed)
  time: string (HH:MM format, required)
  status: enum ["pending", "confirmed", "cancelled"] (default: "pending")
  notes: string (optional, max 500 chars)
  createdAt: Date (indexed)
  updatedAt: Date

  // Indexes
  _index_userId_status
  _index_date
  _index_doctorName
}
```

---

## 🎨 UI/UX Implementation

### Responsive Design

```tailwind
Mobile (default): Full width, single column
sm: 640px - Tablet adjustments
md: 768px - Two columns for grids
lg: 1024px - Three columns, layouts
xl: 1280px - Full desktop layout
```

### Color Theme

```
Primary: Blue (#0ea5e9) - Main actions
Secondary: Green (#22c55e) - Success, confirmations
Accent: Purple (#a855f7) - Highlights
Neutral: Grays - Text, backgrounds, borders
Status Colors:
  - Confirmed: Green
  - Pending: Yellow
  - Cancelled: Red
```

### Interactive Elements

```
Button Variants:
  - primary: Blue background
  - secondary: Green background
  - danger: Red background
  - ghost: Transparent, border only

Form Elements:
  - Focus ring (blue)
  - Error state (red border)
  - Disabled state (opacity)
  - Helper text support

Animations:
  - Page fade-in on load
  - Button hover effects
  - Smooth transitions
  - Framer Motion for complex animations
```

---

## 🧪 Testing Workflows

### Test User Accounts

```
Regular User:
- Email: user@example.com
- Password: TestPassword123

Admin User:
- Email: admin@example.com
- Password: TestPassword123
- Role: admin (set manually in DB)
```

### Workflow 1: User Booking

1. Register new account
2. Go to `/appointments`
3. Click "Book Appointment"
4. Fill form (Dr. Smith, tomorrow, 14:00)
5. Submit → Success toast
6. Appointment appears in list
7. Click delete → Confirmation dialog
8. Confirm → Removed from list

### Workflow 2: Admin Management

1. Login as admin user
2. Go to `/admin`
3. View all appointments (no userId filter)
4. Change status dropdown → Update
5. Switch to "Users" tab
6. Search for user
7. Change role: user → admin → user
8. Verify role persists after reload

### Workflow 3: Search & Filter

1. Create 5 appointments with different doctors
2. Search for specific doctor → Filters list
3. Filter by status → Shows only that status
4. Sort by date ascending/descending
5. Pagination: Create 20+ appointments
6. Navigate through pages with prev/next buttons

### Workflow 4: Session Management

1. Login successfully
2. Open DevTools → Application → Cookies
3. Verify `token` cookie is HTTP-only
4. Click navbar logout → Redirects to home
5. Try to access `/appointments` → Redirects to `/login`
6. Login again → Works fine

---

## 🚀 Deployment Checklist

### Before Production

- [ ] Update JWT_SECRET to strong random string
- [ ] Set NEXT_PUBLIC_MONGO_URI to production MongoDB
- [ ] Enable HTTPS in production environment
- [ ] Set NODE_ENV=production
- [ ] Review security headers in next.config.ts
- [ ] Test all authentication flows
- [ ] Verify email validation works
- [ ] Check error handling on API routes
- [ ] Load test with multiple concurrent users

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy → Auto builds and deploys

---

## 📚 Code Organization Philosophy

### DRY (Don't Repeat Yourself)

- Form validation shared in Zod schemas
- API error handling in `lib/api.ts`
- Component styles in Tailwind config
- Authentication logic in custom hooks

### SOLID Principles

- Single Responsibility: Each component does one thing
- Open/Closed: Components accept props for extension
- Liskov Substitution: Components interchangeable
- Dependency Inversion: Use abstraction (hooks), not direct API calls

### Type Safety

- Strict TypeScript mode enabled
- All API responses typed
- Form data validated with Zod
- Props interfaces for all components

---

## 🔧 Customization Guide

### Change Primary Color

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: "#your-color",
    600: "#darker-shade",
    700: "#darkest-shade"
  }
}
```

### Add New Appointment Status

1. Update `AppointmentType` in `src/types/index.ts`
2. Update Appointment schema enum
3. Update status select options in components
4. Update `getStatusColor()` utility

### Add Doctor Specialties

1. Add field to Appointment schema
2. Add FormSelect component for specialties
3. Add filter logic in API and frontend

---

## 📖 File by File Overview

### Entry Points

- `src/app/layout.tsx` - Root layout with Toaster, Navbar
- `src/app/ClientLayout.tsx` - Client wrapper for providers
- `middleware.ts` - Route protection and redirects

### Core Feature Files

- `src/app/appointments/page.tsx` - Main appointments list (Feature 1, 4)
- `src/components/BookingModal.tsx` - Booking form (Feature 3)
- `src/lib/auth.ts` - Authentication helpers (Feature 2)
- `src/hooks/useAuth.ts` - Auth state management (Feature 5)
- `src/hooks/useAppointments.ts` - Appointment fetching (Feature 1, 4, 5)

### API Implementation

- `src/app/api/auth/*` - Authentication endpoints
- `src/app/api/appointments/*` - CRUD operations
- `src/app/api/users/*` - User management

---

## ⚠️ Common Issues & Solutions

**Issue**: MongoDB connection failed
**Solution**: Ensure `mongod` is running or check MongoDB Atlas connection string

**Issue**: Form validation not working
**Solution**: Check Zod schema and form field names match exactly

**Issue**: Appointments not loading after booking
**Solution**: Clear browser cache, check API response in DevTools

**Issue**: Admin routes not accessible
**Solution**: Verify user role is "admin" in database user document

**Issue**: Pagination buttons don't work
**Solution**: Check page state updates trigger API refetch

---

## 🎓 Learning Resources

- [Next.js 14 Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [MongoDB Mongoose](https://mongoosejs.com/docs/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)

---

**Built with ❤️ - Ready for production deployment!**
