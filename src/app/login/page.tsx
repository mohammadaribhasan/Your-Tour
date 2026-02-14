"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { FormInput } from "@/components/FormInput";
import { motion } from "framer-motion";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [loginTab, setLoginTab] = useState<"email" | "phone" | "google">(
    "email",
  );
  const [phoneVerificationId, setPhoneVerificationId] = useState<string | null>(
    null,
  );
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [isLoadingPhone, setIsLoadingPhone] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/appointments");
    }
  }, [isAuthenticated, router]);

  // Email/Password Login
  const onEmailSubmit = async (data: LoginFormData) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      toast.success("Login successful!");
      router.push("/appointments");
    } catch (error: any) {
      const errorMessage = getFirebaseErrorMessage(error.code);
      toast.error(errorMessage);
    }
  };

  // Google Sign-In
  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      // Create/update user in MongoDB via API
      const token = await result.user.getIdToken();
      const response = await fetch("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        // User doesn't exist in DB, create them
        await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            email: result.user.email || "",
            firstName: result.user.displayName?.split(" ")[0] || "",
            lastName: result.user.displayName?.split(" ")[1] || "",
            phone: result.user.phoneNumber || "",
            firebaseUid: result.user.uid,
          }),
        });
      }

      toast.success("Google sign-in successful!");
      router.push("/appointments");
    } catch (error: any) {
      const errorMessage = getFirebaseErrorMessage(error.code);
      toast.error(errorMessage);
    }
  };

  // Phone Sign-In
  const handlePhoneSignIn = async () => {
    if (!phoneNumber.trim()) {
      toast.error("Please enter a phone number");
      return;
    }

    setIsLoadingPhone(true);
    try {
      // Note: Phone authentication requires proper setup in Firebase Console
      // For now, we'll show a placeholder
      toast.error(
        "Phone authentication requires Firebase Console configuration",
      );
      // Actual implementation would be:
      // const appVerifier = new RecaptchaVerifier('recaptcha-container', {...}, auth);
      // const result = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      // setPhoneVerificationId(result.verificationId);
    } catch (error: any) {
      const errorMessage = getFirebaseErrorMessage(error.code);
      toast.error(errorMessage);
    } finally {
      setIsLoadingPhone(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="p-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">Login to your MediCare account</p>
          </div>

          {/* Login Method Tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-200">
            <button
              onClick={() => setLoginTab("email")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                loginTab === "email"
                  ? "border-b-2 border-primary-600 text-primary-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Email
            </button>
            <button
              onClick={() => setLoginTab("phone")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                loginTab === "phone"
                  ? "border-b-2 border-primary-600 text-primary-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Phone
            </button>
            <button
              onClick={() => setLoginTab("google")}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                loginTab === "google"
                  ? "border-b-2 border-primary-600 text-primary-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Google
            </button>
          </div>

          {/* Email/Password Login */}
          {loginTab === "email" && (
            <form onSubmit={handleSubmit(onEmailSubmit)} className="space-y-4">
              <FormInput
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                error={errors.email?.message}
              />

              <FormInput
                label="Password"
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                error={errors.password?.message}
              />

              <Button
                type="submit"
                isLoading={isSubmitting}
                disabled={isSubmitting}
                className="w-full"
              >
                Login with Email
              </Button>
            </form>
          )}

          {/* Phone Login */}
          {loginTab === "phone" && (
            <div className="space-y-4">
              {!phoneVerificationId ? (
                <>
                  <FormInput
                    label="Phone Number"
                    type="tel"
                    placeholder="+1234567890"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                  <div id="recaptcha-container" />
                  <Button
                    onClick={handlePhoneSignIn}
                    isLoading={isLoadingPhone}
                    disabled={isLoadingPhone}
                    className="w-full"
                  >
                    Send OTP
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-600">
                    Enter the OTP sent to {phoneNumber}
                  </p>
                  <FormInput
                    label="OTP Code"
                    type="text"
                    placeholder="000000"
                    value={phoneOtp}
                    onChange={(e) => setPhoneOtp(e.target.value)}
                  />
                  <Button className="w-full">Verify OTP</Button>
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => {
                      setPhoneVerificationId(null);
                      setPhoneOtp("");
                    }}
                  >
                    Change Phone Number
                  </Button>
                </>
              )}
            </div>
          )}

          {/* Google Sign-In */}
          {loginTab === "google" && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 text-center">
                Sign in with your Google account
              </p>
              <Button
                onClick={handleGoogleSignIn}
                disabled={isSubmitting}
                className="w-full bg-white text-gray-900 border border-gray-300 hover:bg-gray-50"
              >
                <svg
                  className="w-5 h-5 mr-2 inline"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign in with Google
              </Button>
            </div>
          )}

          <div className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Sign up here
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

// Helper function to get user-friendly error messages
function getFirebaseErrorMessage(code: string): string {
  const errorMessages: { [key: string]: string } = {
    "auth/user-not-found": "User not found. Please check your email.",
    "auth/wrong-password": "Incorrect password. Please try again.",
    "auth/invalid-email": "Invalid email address.",
    "auth/user-disabled": "This account has been disabled.",
    "auth/too-many-requests":
      "Too many failed login attempts. Please try again later.",
    "auth/network-request-failed":
      "Network error. Please check your connection.",
    "auth/popup-closed-by-user": "Sign-in popup was closed.",
    "auth/popup-blocked": "Sign-in popup was blocked by your browser.",
  };
  return errorMessages[code] || "Authentication failed. Please try again.";
}
