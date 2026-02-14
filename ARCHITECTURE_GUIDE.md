# 🗺️ MediCare Application Architecture & Flow Map

## User Journey Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         HOME PAGE (/)                           │
│  - Marketing hero section with features                         │
│  - "Get Started" → Register or "Login" → Login                 │
└────────────────────────────────────────────────────────────────┘
                              ↓
                    ┌─────────────────────┐
                    │  UNAUTHENTICATED    │
                    │  USER FLOW          │
                    └─────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              REGISTER PAGE (/register)                           │
│  Form Fields:                                                   │
│  - Email (validated)                                            │
│  - First Name                                                   │
│  - Last Name                                                    │
│  - Phone (validated: 10+ digits)                               │
│  - Password (validated: 6+ chars)                              │
│  - Confirm Password (must match)                               │
│  ↓ Submit                                                       │
│  POST /api/auth/register                                       │
│  ↓ On success                                                   │
│  Redirect to /login with success message                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                LOGIN PAGE (/login)                              │
│  Form Fields:                                                   │
│  - Email                                                        │
│  - Password                                                     │
│  ↓ Submit                                                       │
│  POST /api/auth/login                                          │
│  ↓ On success (returns JWT token)                              │
│  - Token stored in HTTP-only cookie                            │
│  - User state updated                                          │
│  - Redirect to /appointments                                   │
└─────────────────────────────────────────────────────────────────┘
                    ↓ (User now authenticated)
                    ┌─────────────────────┐
                    │   AUTHENTICATED     │
                    │   USER FLOW         │
                    └─────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│            APPOINTMENTS PAGE (/appointments)                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ FILTER SECTION                                           │  │
│  │ - Search by Doctor Name [      ] ← triggers regex filter │  │
│  │ - Status Filter [All/Pending/Confirmed/Cancelled]        │  │
│  │ - Sort By [CreatedAt/Date/DoctorName]                   │  │
│  │ - Sort Order [Ascending/Descending]                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ APPOINTMENTS GRID (10 per page)                          │  │
│  │ ┌────────────────────────────────────────────────────┐  │  │
│  │ │ Dr. Smith           | Status: [pending ▼]         │  │  │
│  │ │ 2024-02-20 at 14:00 |                             │  │  │
│  │ │ Notes: "Regular checkup"                          │  │  │
│  │ │ [Details] [Edit] [Delete]                         │  │  │
│  │ └────────────────────────────────────────────────────┘  │  │
│  │ (More cards...)                                         │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ PAGINATION                                              │  │
│  │ Previous [1] [2] [3] Next                              │  │
│  └──────────────────────────────────────────────────────────┘  │
│  [+ Book Appointment Button] (top right)                       │
└─────────────────────────────────────────────────────────────────┘
         ↓ clicks "Book Appointment"
┌─────────────────────────────────────────────────────────────────┐
│              BOOKING MODAL (overlay)                            │
│  Form Fields:                                                   │
│  - Doctor Name [           ]                                    │
│  - Appointment Date [▼] (date picker, future dates only)       │
│  - Appointment Time [14:00]                                     │
│  - Notes [                  ] (optional)                        │
│  ↓ Submit → POST /api/appointments ↓                           │
│  Toast: "Appointment booked successfully!"                     │
│  Modal closes → New appointment appears in list                │
└─────────────────────────────────────────────────────────────────┘
         ↓ clicks "Delete" on appointment
         ↓ Confirmation dialog shown
         ↓ DELETE /api/appointments/[id]
         ↓ Toast: "Appointment deleted!"
         ↓ Appointment removed from list


                    ┌─────────────────────┐
                    │    ADMIN FLOW       │
                    │ (if user.role =     │
                    │    "admin")         │
                    └─────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              ADMIN DASHBOARD (/admin)                           │
│  ┌────────────────── TAB NAVIGATION ───────────────────────┐   │
│  │ [Appointments] [Users]                                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  TAB 1: APPOINTMENTS (same as user, but shows ALL)             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Search, Filter, Sort (works on all appointments)        │   │
│  │ Status Change Dropdown (pending → confirm → cancel)     │   │
│  │ Delete Button (with confirmation)                       │   │
│  │ Pagination for all appointments                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  TAB 2: USERS (list all registered users)                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Search by name/email [           ]                      │   │
│  │ List of users with role selector:                       │   │
│  │ - John Doe | email@example.com | Role: [user ▼]       │   │
│  │   ↓ change → Role: [admin ▼]                           │   │
│  │   ↓ PATCH /api/users/[id] → role updated, toast shown  │   │
│  │ - Jane Smith | another@ex.com | Role: [admin ▼]       │   │
│  │ Pagination (10 users per page)                          │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘

              ↓ Any page ↓ Click "Logout" in navbar
┌─────────────────────────────────────────────────────────────────┐
│                    LOGOUT FLOW                                  │
│  POST /api/auth/logout                                          │
│  ↓ Cookie cleared                                               │
│  ↓ User state reset                                             │
│  ↓ Redirect to home page (/)                                    │
│  ↓ All protected routes inaccessible now                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      REACT COMPONENTS                           │
│                    (src/components)                             │
│  - Button, Card, FormInput, Navbar, etc.                       │
│  - AppointmentCard, Pagination                                 │
│  - BookingModal, AdminAppointments, AdminUsers                │
└──────────────┬──────────────────────────────────────────────────┘
               │
        ┌──────↓──────┐
        │ Custom Hooks │
        │ (src/hooks)  │
        └──────┬──────┘
               │
        ┌──────↓────────────────────────────┐
        │ useAuth()          - Gets /api/auth/me
        │ useAppointments()   - Gets /api/appointments
        │ useBookingForm()    - Posts /api/appointments
        │ useAppointmentActions() - Patch/Delete operations
        └──────┬────────────────────────────┘
               │
        ┌──────↓──────────────────────────────┐
        │  SWR (Data Fetching & Caching)      │
        │  - Auto refetch on focus            │
        │  - Cache invalidation               │
        │  - Error handling                   │
        └──────┬──────────────────────────────┘
               │
        ┌──────↓────────────────────────────────────┐
        │  Next.js API Routes (src/app/api)         │
        │  /auth/register, /auth/login, etc.        │
        │  /appointments, /appointments/[id]        │
        │  /users, /users/[id]                      │
        └──────┬────────────────────────────────────┘
               │
        ┌──────↓──────────────────────────┐
        │  Validation & Authorization      │
        │  - Zod schema validation         │
        │  - JWT token verification        │
        │  - Role-based access control    │
        └──────┬──────────────────────────┘
               │
        ┌──────↓──────────────────────────┐
        │  Mongoose Models                 │
        │  - User                          │
        │  - Appointment                   │
        └──────┬──────────────────────────┘
               │
        ┌──────↓──────────────────────────┐
        │  MongoDB Database                │
        │  - clinic-appointments (database)│
        │  - users (collection)            │
        │  - appointments (collection)     │
        └──────────────────────────────────┘
```

---

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                   REGISTRATION FLOW                             │
└─────────────────────────────────────────────────────────────────┘

User inputs:
email password name phone confirmPassword
        ↓
    [Register Form]
        ↓
React Hook Form validates with Zod ← checks all fields
        ↓
POST /api/auth/register
{
  email: str,
  password: str,
  firstName: str,
  lastName: str,
  phone: str
}
        ↓
API:
1. Zod schema validation ← catches errors
2. Check if user exists ← prevents duplicates
3. Hash password with bcryptjs (10 rounds)
4. Create user in MongoDB
5. Return success response
        ↓
Response:
{
  success: true,
  data: {
    _id: "...",
    email: "...",
    firstName: "...",
    lastName: "...",
    role: "user"
  }
}
        ↓
Toast: "Registration successful! Please login."
        ↓
Redirect to /login


┌─────────────────────────────────────────────────────────────────┐
│                      LOGIN FLOW                                 │
└─────────────────────────────────────────────────────────────────┘

User inputs:
email password
        ↓
    [Login Form]
        ↓
POST /api/auth/login
{
  email: str,
  password: str
}
        ↓
API:
1. Zod schema validation
2. Find user in MongoDB by email
3. Compare password with bcryptjs.compare()
4. Generate JWT token with payload:
   {
     userId: user._id,
     email: user.email,
     role: user.role
   }
5. Set HTTP-only cookie with token
6. Return response with token
        ↓
Response:
{
  success: true,
  data: {
    token: "eyJ...",
    user: {
      _id: "...",
      email: "...",
      firstName: "...",
      role: "user"
    }
  }
}
        ↓
Frontend:
- SWR cache invalidated
- useAuth hook rerun
- GET /api/auth/me called
        ↓
API (GET /api/auth/me):
1. Get token from cookie
2. Verify JWT signature with JWT_SECRET
3. Extract userId from payload
4. Fetch user from MongoDB
5. Return user data
        ↓
Response:
{
  success: true,
  data: {
    _id: "...",
    email: "...",
    firstName: "...",
    role: "user"
  }
}
        ↓
useAuth() hook updates state with user data
        ↓
Toast: "Login successful!"
        ↓
Redirect to /appointments (or /admin if admin)


┌─────────────────────────────────────────────────────────────────┐
│                      SESSION FLOW                               │
└─────────────────────────────────────────────────────────────────┘

Page loads (or user refreshes):
        ↓
middleware.ts runs:
1. Check if current route needs protection
2. Call getCurrentUser() → reads cookie
        ↓
getCurrentUser()
1. Get 'token' from request.cookies
2. Verify JWT with jwt.verify()
3. Return JWTPayload: {userId, email, role}
4. If invalid → return null
        ↓
Middleware:
If route is /admin and role !== "admin":
  → Redirect to /
If route is /appointments and !authenticated:
  → Redirect to /login
Otherwise:
  → Allow access to page
        ↓
Component (browser side):
useAuth() hook runs:
1. GET /api/auth/me
2. Response: current user object
3. isAuthenticated = true
4. Can access protected features


┌─────────────────────────────────────────────────────────────────┐
│                      LOGOUT FLOW                                │
└─────────────────────────────────────────────────────────────────┘

User clicks "Logout" button
        ↓
POST /api/auth/logout
        ↓
API:
1. Delete 'token' from cookies
2. Return success response
        ↓
Frontend:
1. logout() function called in useAuth
2. User state set to null
3. SWR cache cleared/mutated
4. Redirect to home page (/)
        ↓
All protected routes now redirect to /login
```

---

## Appointment CRUD Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    CREATE (POST)                                │
└─────────────────────────────────────────────────────────────────┘

User clicks "Book Appointment"
        ↓
<BookingModal /> opens
        ↓
User fills form:
- Doctor name: "Dr. Smith"
- Date: "2024-02-25"
- Time: "14:00"
- Notes: "Regular checkup" (optional)
        ↓
Submit button clicked
        ↓
React Hook Form validation:
1. All required fields present?
2. Zod schema validation
3. If errors: display error messages
4. If valid: submit
        ↓
useBookingForm().bookAppointment({...})
        ↓
POST /api/appointments
{
  doctorName: "Dr. Smith",
  date: "2024-02-25",
  time: "14:00",
  notes: "Regular checkup"
}
        ↓
API:
1. getCurrentUser() → verify auth
2. Create appointment with:
   - userId: currentUser.userId
   - status: "pending"
   - timestamps
3. Save to MongoDB
4. Return created appointment
        ↓
Frontend:
- Toast: "Appointment booked successfully!"
- Modal closes
- Appointment list refetches
- New appointment visible in list


┌─────────────────────────────────────────────────────────────────┐
│                    READ (GET - List)                            │
└─────────────────────────────────────────────────────────────────┘

Page loads: /appointments
        ↓
useAppointments({page: 1, pageSize: 10, ...})
        ↓
GET /api/appointments?
  page=1
  &pageSize=10
  &status=confirmed
  &doctorName=Smith
  &sortBy=date
  &sortOrder=desc
        ↓
API:
1. getCurrentUser() → verify auth
2. Build MongoDB query:
   if user: filter.userId = currentUser.userId
   if status: filter.status = status
   if doctorName: filter.doctorName = {$regex, $options: "i"}
3. Find appointments with conditions
4. Skip: (page-1) * pageSize
5. Limit: pageSize
6. Sort: {[sortBy]: sortOrder}
7. Count total documents
8. Return response with pagination meta
        ↓
Response:
{
  success: true,
  data: [
    { _id, userId, doctorName, date, time, status, notes },
    { ... },
    (10 items max)
  ],
  pagination: {
    total: 23,
    page: 1,
    pageSize: 10,
    totalPages: 3
  }
}
        ↓
Frontend:
- Appointments displayed in grid
- Pagination shows "Page 1 of 3"
- SWR caching prevents refetch on re-render


┌─────────────────────────────────────────────────────────────────┐
│                    UPDATE (PATCH)                               │
└─────────────────────────────────────────────────────────────────┘

Admin clicks status dropdown: "pending" → "confirmed"
        ↓
useAppointmentActions().updateAppointment(id, {status: "confirmed"})
        ↓
PATCH /api/appointments/[id]
{
  status: "confirmed"
}
        ↓
API:
1. getCurrentUser()
2. Find appointment by ID
3. Check authorization:
   if user: only if appointment.userId === currentUser.userId
   if admin: allowed
4. Update fields in appointment
5. Save to MongoDB
6. Return updated appointment
        ↓
Frontend:
- Toast: "Appointment updated successfully!"
- Appointment card updates (or list refetches)
- Status badge changes color


┌─────────────────────────────────────────────────────────────────┐
│                    DELETE (DELETE)                              │
└─────────────────────────────────────────────────────────────────┘

User/Admin clicks "Delete" button
        ↓
Confirmation dialog shown:
"Are you sure you want to delete this appointment?"
        ↓
User confirms
        ↓
useAppointmentActions().deleteAppointment(id)
        ↓
DELETE /api/appointments/[id]
        ↓
API:
1. getCurrentUser()
2. Find appointment by ID
3. Check authorization:
   if user: only if appointment.userId === currentUser.userId
   if admin: allowed
4. Delete from MongoDB
5. Return success response
        ↓
Frontend:
- Toast: "Appointment deleted successfully!"
- Appointment removed from list
- Pagination recalculates if needed
```

---

## Permission Matrix

```
                    User    Admin
                    ────    ─────
Browse own apps      ✓        ✗ (but sees all)
Browse all apps      ✗        ✓
Create appointment   ✓        ✓
Edit own apt.        ✓        ✗ (but any apt.)
Delete own apt.      ✓        ✗ (but any apt.)
View users          ✗        ✓
Change user role    ✗        ✓
Change own profile  ✓        ✓
```

---

## Database Query Examples

```javascript
// Find user's appointments
db.appointments.find(
  { userId: ObjectId("user123") },
  { userId: 1, doctorName: 1, date: 1, status: 1 },
);

// Find and filter appointments
db.appointments
  .find({
    $and: [
      { userId: ObjectId("user123") },
      { status: "pending" },
      { doctorName: { $regex: "Smith", $options: "i" } },
    ],
  })
  .limit(10)
  .skip(0)
  .sort({ date: -1 });

// Find all users (admin)
db.users.find({}, { email: 1, firstName: 1, lastName: 1, role: 1 });

// Indexes for performance
db.appointments.createIndex({ userId: 1, status: 1 });
db.appointments.createIndex({ date: 1 });
db.appointments.createIndex({ doctorName: 1 });
db.users.createIndex({ email: 1 });
```

---

This complete architecture ensures:

- ✅ Clean data flow
- ✅ Proper authorization at every level
- ✅ Efficient database queries
- ✅ Type-safe operations
- ✅ User-friendly feedback (toasts)
- ✅ Responsive UI
- ✅ Scalable design
