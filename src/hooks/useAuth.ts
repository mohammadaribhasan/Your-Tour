"use client";

import { useEffect, useState } from "react";
import {
  User as FirebaseUser,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import useSWR from "swr";

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  phoneNumber: string | null;
  isAnonymous: boolean;
}

/**
 * Custom hook for authentication with Firebase
 */
export function useAuth() {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setFirebaseUser(user);
        setIsLoading(false);
      },
      (error) => {
        setAuthError(error.message);
        setIsLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  // Get user data from API (MongoDB) if authenticated
  const { data: dbUser, error: dbError } = useSWR(
    firebaseUser ? "/api/auth/me" : null,
    async (url) => {
      try {
        const token = await firebaseUser!.getIdToken();
        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch user data");
        const json = await res.json();
        return json.data;
      } catch (error) {
        console.error("Error fetching user data:", error);
        return null;
      }
    },
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    },
  );

  // Log out user
  const logout = async () => {
    try {
      await signOut(auth);
      setAuthError(null);
    } catch (error: any) {
      setAuthError(error.message);
      throw error;
    }
  };

  // Convert Firebase user to AuthUser
  const user: AuthUser | null = firebaseUser
    ? {
        uid: firebaseUser.uid,
        email: firebaseUser.email || "",
        displayName: firebaseUser.displayName,
        photoURL: firebaseUser.photoURL,
        phoneNumber: firebaseUser.phoneNumber,
        isAnonymous: firebaseUser.isAnonymous,
      }
    : null;

  // Check if user is authenticated
  const isAuthenticated = !!user && !firebaseUser?.isAnonymous;

  return {
    user,
    isAuthenticated,
    isLoading,
    error: authError || dbError?.message,
    logout,
    firebaseUser,
    dbUser,
  };
}
