# 🚀 Quick Start Guide - Copy & Paste Commands

## Step 1: Install Dependencies

```bash
npm install
```

This installs all required packages from package.json:

- Next.js 14+, React, TypeScript
- Tailwind CSS, PostCSS
- Mongoose (MongoDB)
- JWT, bcryptjs (authentication)
- React Hook Form, Zod (forms)
- SWR (data fetching)
- Framer Motion (animations)
- React Hot Toast (notifications)

**Expected time**: 2-5 minutes

---

## Step 2: Start MongoDB

### Option A: Local MongoDB

```bash
# Windows
mongod

# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Get connection string
5. Update `.env.local` with connection string

**Verify Connection**:

```bash
# In another terminal
mongosh  # MongoDB shell
> show dbs  # Should show databases
```

---

## Step 3: Verify Environment Variables

Check `.env.local` exists with:

```env
NEXT_PUBLIC_MONGO_URI=mongodb://localhost:27017/clinic-appointments
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**For Production**:

```env
NEXT_PUBLIC_MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/clinic-appointments
JWT_SECRET=<generate-strong-random-string>
NEXT_PUBLIC_API_URL=https://yourdomain.com
```

Generate strong JWT_SECRET:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Step 4: Start Development Server

```bash
npm run dev
```

Output should show:

```
  ▲ Next.js 16.1.6
  - Local:        http://localhost:3000
  - Environments: .env.local
```

**Open in browser**: http://localhost:3000

---

## Step 5: Test the Application

### Create First User Account

1. Click "Sign Up" button
2. Fill form:
   - Email: test@example.com
   - Password: TestPassword123
   - First Name: John
   - Last Name: Doe
   - Phone: 1234567890
3. Click "Create Account"
4. Redirects to login page

### Login

1. Enter email: test@example.com
2. Enter password: TestPassword123
3. Click "Login"
4. Redirected to `/appointments` page

### Book Appointment

1. Click "Book Appointment" button
2. Fill form:
   - Doctor Name: Dr. Smith
   - Date: Tomorrow (use date picker)
   - Time: 14:00
   - Notes: Just a checkup
3. Click "Book Appointment"
4. Green toast: "Appointment booked successfully!"
5. Appears in appointments list

### Test Filtering & Sorting

On `/appointments` page:

- **Search**: Type "Smith" in doctor search → filters list
- **Filter**: Select "Pending" in status dropdown → shows only pending
- **Sort**: Change sort dropdown to "date" → reorders list
- **Pagination**: If 10+ appointments, next/previous buttons appear

### Test Logout

1. Click user name dropdown in navbar (right side)
2. Click "Logout"
3. Redirected to home page
4. Try to access `/appointments` → redirects to `/login`

---

## Step 6: Test Admin Features

### Make User Admin

1. Open MongoDB CLI or MongoDB Compass
2. Navigate to database: `clinic-appointments`
3. Collection: `users`
4. Find your test user (test@example.com)
5. Change role field: "user" → "admin"
6. Save

### Access Admin Dashboard

1. Logout and login again
2. Click "Admin" in navbar (now visible)
3. See two tabs: "Appointments" & "Users"

### Admin Appointments

- View all appointments from all users
- Click status dropdown to change status
- Delete button removes appointment
- Same search/filter/sort as user view

### Admin Users

- See all registered users
- Search by name or email
- Change user role (user ↔ admin)
- Role change saved to database immediately

---

## Step 7: Build for Production

```bash
npm run build
npm start
```

Opens production server on http://localhost:3000

**Build output** should show:

```
✓ build compiled successfully
✓ Collecting page data ...
✓ Finalizing page optimization ...

Route (kind)                           Size     First Load JS
...
```

---

## 🎯 Common Commands

### Development

```bash
npm run dev          # Start dev server on port 3000
npm run lint         # Check code with ESLint
npm run build        # Build for production
npm start            # Run production build
```

### Database

```bash
mongosh              # Open MongoDB shell
> show dbs           # List databases
> use clinic-appointments  # Switch to app database
> db.users.find()    # View all users
> db.appointments.find()  # View all appointments
```

### Debugging

```bash
# In browser DevTools
localStorage.getItem('user')     # Won't exist (uses cookies)
document.cookie                   # See auth token cookie
Network tab → Check API calls     # See XHR requests
Console tab                       # See error messages
```

---

## 🔍 Verification Checklist

After starting, verify:

- [ ] Homepage loads (http://localhost:3000)
- [ ] Features visible: Marketing sections, buttons
- [ ] Register page loads (click "Get Started")
- [ ] Can register new account
- [ ] Can login with registered account
- [ ] Appointments page loads after login
- [ ] Can book appointment
- [ ] Appointment appears in list
- [ ] Can search by doctor name
- [ ] Can filter by status
- [ ] Can sort appointments
- [ ] Can delete appointment (with confirmation)
- [ ] Can logout
- [ ] Redirects to `/login` when accessing `/appointments` without auth
- [ ] MongoDB contains user and appointment documents

---

## 📱 Test All Responsive Sizes

In browser DevTools (F12):

1. **Mobile** (375px - iPhone SE)
   - Navbar collapses to hamburger menu
   - Cards stack vertically
   - Forms full width

2. **Tablet** (768px - iPad)
   - 2-column layout for appointments
   - Sidebar not visible

3. **Desktop** (1024px+)
   - 3-column grid for appointments
   - Full navbar visible
   - Optimized spacing

Test responsive toggle: `Ctrl+Shift+M` (Windows) or `Cmd+Shift+M` (Mac)

---

## 🐛 Troubleshooting Commands

### Port 3000 Already in Use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Clear Node Modules Cache

```bash
rm -rf node_modules package-lock.json
npm install
```

### Reset Database

```bash
# MongoDB shell
> use clinic-appointments
> db.dropDatabase()
```

### Check Environment Variables

```bash
node -e "console.log(process.env.NEXT_PUBLIC_MONGO_URI)"
```

---

## 📊 File Structure to Verify

After `npm install`, check these exist:

```
your-tour/
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── admin/
│   │   ├── appointments/
│   │   ├── login/
│   │   ├── register/
│   │   ├── page.tsx ✓
│   │   ├── layout.tsx ✓
│   │   └── globals.css ✓
│   ├── components/ (13 files) ✓
│   ├── hooks/ (4 files + index.ts) ✓
│   ├── lib/ (4 files) ✓
│   ├── models/ (2 files) ✓
│   ├── types/
│   │   └── index.ts ✓
│   └── public/
├── middleware.ts ✓
├── tailwind.config.ts ✓
├── next.config.ts ✓
├── tsconfig.json ✓
├── postcss.config.mjs ✓
├── package.json ✓
├── .env.local ✓
├── node_modules/ (after npm install)
└── .next/ (after npm run dev)
```

---

## 🚀 Deploy to Vercel (Production)

### Prerequisites

- GitHub account with code pushed
- Vercel account (vercel.com)

### Steps

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial commit: MediCare appointment booking system"
git push origin main

# 2. Import in Vercel
# Go to vercel.com/new
# Select your GitHub repository
# Click Import

# 3. Set Environment Variables
# In Vercel dashboard project settings → Environment Variables
# Add 3 variables:
# NEXT_PUBLIC_MONGO_URI = your_mongodb_uri
# JWT_SECRET = your_secret
# NEXT_PUBLIC_API_URL = your_vercel_url

# 4. Deploy
# Vercel auto-deploys on push
# Your app available at: whatever-vercel-gives.vercel.app
```

---

## 📞 Support & Resources

### Official Docs

- [Next.js Docs](https://nextjs.org/docs)
- [MongoDB Mongoose](https://mongoosejs.com)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)

### Helpful Links

- [MongoDB UI Tools](https://www.mongodb.com/products/compass) - GUI for MongoDB
- [Postman](https://postman.com) - API testing
- [VS Code REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) - API testing in VS Code

### Error Messages

See `IMPLEMENTATION_GUIDE.md` for common issues and solutions

---

## ✅ All Systems Go!

Once you see this in terminal:

```
▲ Next.js 16.1.6
  - Local:        http://localhost:3000
```

**Your clinic appointment booking system is ready!** 🎉

Visit http://localhost:3000 and start booking appointments.

Happy coding! 🚀
