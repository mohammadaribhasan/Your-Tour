// Firebase client-side configuration
import { initializeApp } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Fire Authentication and get a reference to the service
export const auth = getAuth(app);

// Enable persistence so user stays logged in
setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.error("Failed to enable auth persistence:", error);
});

// Enable emulator in development if needed
if (
  typeof window !== "undefined" &&
  !auth.emulatorConfig &&
  process.env.NODE_ENV === "development"
) {
  // Uncomment to enable Firebase emulator locally
  // connectAuthEmulator(auth, "http://localhost:9099");
}

export default app;
