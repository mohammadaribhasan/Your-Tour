# Firebase Authentication Setup Guide

Your MediCare appointment booking system has been updated to use **Firebase Authentication** instead of custom JWT. This guide will help you set up Firebase for your project.

## What Has Changed

✅ **Authentication Provider**: Firebase (Email/Password, Phone, Google)
✅ **User Management**: Handled by Firebase Auth Service
✅ **Password Security**: Firebase handles encryption and security
✅ **Session Management**: Firebase manages user sessions client-side
✅ **Database**: Still using MongoDB for appointments and user data (synced with Firebase)

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Create a project"**
3. Enter project name: `medicare-appointments`
4. Select your region and click **Create project**
5. Wait for project creation to complete

## Step 2: Enable Authentication Methods

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click **Create new provider** or enable these:

### Email/Password

- Click **Email/Password**
- Toggle **Enable** ON
- Click **Save**

### Google Sign-In

- Click **Google**
- Toggle **Enable** ON
- Provide a **Project Support Email** (any email is fine)
- Click **Save**

### Phone (Optional - Requires Setup)

- Click **Phone**
- Toggle **Enable** ON
- Add your reCAPTCHA key (see section below)
- Click **Save**

## Step 3: Get Your Firebase Config

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Click **General** tab
3. Under "Your apps", click **</> Web** to add a web app
4. Enter app name: `medicare`
5. Check "Also set up Firebase Hosting"
6. Click **Register app**
7. You'll see a config object that looks like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
};
```

## Step 4: Update Environment Variables

Open `.env.local` and fill in your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyD...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

## Step 5: Set Up Firebase Admin SDK (Server-Side)

For server-side verification of Firebase tokens, you have two options:

### Option A: Application Default Credentials (Recommended for Production)

1. This works automatically when deployed to Google Cloud, Vercel, etc.
2. No additional setup needed for local development

### Option B: Service Account Key (For Local Development)

1. Go to **Project Settings** → **Service Accounts**
2. Click **Generate New Private Key**
3. A JSON file will be downloaded
4. Convert to base64:
   - On Mac/Linux: `cat your-file.json | base64`
   - On Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes('your-file.json'))`
5. Add to `.env.local`:
   ```env
   FIREBASE_SERVICE_ACCOUNT=encoded_base64_string_here
   ```

## Step 6: Install Dependencies

Install the updated packages:

```bash
npm install
```

## Step 7: Test Your Setup

### Test Email/Password

1. Go to http://localhost:3000/register
2. Create an account with email and password
3. You should see the account in Firebase Console → **Authentication** → **Users**
4. Try logging in at /login

### Test Google Sign-In

1. Go to /login tab and click "Google"
2. Sign in with a Google account
3. You should be redirected to /appointments

### Test Phone (if enabled)

1. Go to /login and click "Phone" tab
2. Enter a phone number
3. Note: Phone auth requires reCAPTCHA setup (see below)

## Step 8: Phone Authentication (Optional)

To enable phone authentication, you need reCAPTCHA:

1. Go to **Project Settings** → **App Signing**
2. In the Firebase Console, go to **Authentication** → **Sign-in method** → **Phone**
3. Click **Enable reCAPTCHA**
4. In `.env.local`, uncomment and add your reCAPTCHA key:
   ```env
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_recaptcha_key
   ```

## Troubleshooting

### "Module not found: firebase"

- Run `npm install` again
- Make sure firebase is in package.json dependencies

### "Firebase config is undefined"

- Check your .env.local file has all NEXT*PUBLIC_FIREBASE*\* variables
- Make sure they're exact copies from Firebase Console
- Restart dev server: `npm run dev`

### "Auth/app-deleted"

- Clear browser cache and local storage
- Check your Firebase config values again

### "Pop-up blocked"

- Check browser's pop-up settings
- Some browsers block pop-ups by default
- Allow pop-ups for localhost

## Architecture Changes

### Before (JWT)

```
User → Login Form → API /auth/login → JWT Token → Stored in Cookie
```

### After (Firebase)

```
User → Login Form → Firebase Auth → ID Token → API verification
       ↓
    MongoDB (synced user data)
```

## Key Files Updated

- ✅ `src/lib/firebase.ts` - Client-side Firebase config
- ✅ `src/lib/firebase-admin.ts` - Server-side admin SDK
- ✅ `src/hooks/useAuth.ts` - Firebase-aware auth hook
- ✅ `src/app/login/page.tsx` - Email/Password, Phone, Google login
- ✅ `src/app/register/page.tsx` - Email/Password, Google signup
- ✅ `src/app/api/auth/me/route.ts` - Firebase token verification
- ✅ `src/app/api/auth/register/route.ts` - Save Firebase users to MongoDB
- ✅ `src/models/User.ts` - Added firebaseUid field
- ✅ `.env.local` - Added Firebase config variables

## API Changes

### /api/auth/me

**Before**: No Authorization header needed
**After**: Requires `Authorization: Bearer <firebase_id_token>` header

### /api/auth/register

**Before**: Email + Password in body
**After**: Requires Firebase token in header, Firebase handles password

### /api/auth/login

**Before**: Email + Password in body, generates JWT
**After**: Firebase token in header, returns user data

## Next Steps

1. ✅ Create Firebase project
2. ✅ Enable authentication methods
3. ✅ Add Firebase config to .env.local
4. ✅ Run `npm install`
5. ✅ Run `npm run dev`
6. ✅ Test at http://localhost:3000

## Deployment

When deploying to Vercel/AWS/etc:

1. Add environment variables to your deployment platform:
   - All `NEXT_PUBLIC_FIREBASE_*` variables
   - `FIREBASE_PROJECT_ID`
   - (Optional) `FIREBASE_SERVICE_ACCOUNT` if using service account

2. Firebase automatically works with these platforms (Application Default Credentials)

3. You don't need to set up anything special in Firebase Console for deployment

## Need Help?

- [Firebase Documentation](https://firebase.google.com/docs/auth)
- [Next.js Firebase Integration](https://firebase.google.com/docs/auth/web/start)
- [Firebase Console](https://console.firebase.google.com/)

---

Once you've completed these steps, your app will have Firebase authentication with Email/Password, Phone, and Google sign-in! 🎉
