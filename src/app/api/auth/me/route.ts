import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { User } from "@/models/User";
import { adminAuth } from "@/lib/firebase-admin";
import {
  successResponse,
  unauthorizedResponse,
  serverErrorResponse,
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

export async function GET(request: NextRequest) {
  try {
    // Get Firebase user from ID token
    const firebaseUid = await getFirebaseUserFromToken(request);
    if (!firebaseUid) {
      return unauthorizedResponse();
    }

    await connectDB();

    // Find user in MongoDB by Firebase UID
    const user = await User.findOne({ firebaseUid });

    if (!user) {
      return unauthorizedResponse();
    }

    return successResponse({
      _id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      role: user.role,
      firebaseUid: user.firebaseUid,
    });
  } catch (error) {
    console.error("Get current user error:", error);
    return serverErrorResponse("Failed to get current user");
  }
}
