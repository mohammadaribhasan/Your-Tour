import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { User } from "@/models/User";
import { adminAuth } from "@/lib/firebase-admin";
import {
  successResponse,
  errorResponse,
  serverErrorResponse,
  unauthorizedResponse,
} from "@/lib/api";

async function getFirebaseUserFromToken(
  request: NextRequest,
): Promise<string | null> {
  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return null;
    }

    const token = authHeader.slice(7); // Remove "Bearer " prefix
    const decodedToken = await adminAuth.verifyIdToken(token);
    return decodedToken.uid;
  } catch (error) {
    console.error("Token verification error:", error);
    return null;
  }
}

/**
 * Login endpoint for Firebase authentication
 * Client should call this with Firebase ID token in Authorization header
 * This endpoint verifies the token and syncs user data
 */
export async function POST(request: NextRequest) {
  try {
    // Verify Firebase token
    const firebaseUid = await getFirebaseUserFromToken(request);
    if (!firebaseUid) {
      return unauthorizedResponse();
    }

    await connectDB();

    // Find user in MongoDB
    const user = await User.findOne({ firebaseUid });

    if (!user) {
      return errorResponse("User not found. Please sign up first.", 404);
    }

    return successResponse(
      {
        _id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
        firebaseUid: user.firebaseUid,
      },
      "Login successful",
    );
  } catch (error) {
    console.error("Login error:", error);
    return serverErrorResponse("Failed to login");
  }
}
