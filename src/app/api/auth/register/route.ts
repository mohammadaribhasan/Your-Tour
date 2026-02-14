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
import { z } from "zod";

// Validation schema for saving user data (password not needed - handled by Firebase)
const registerSchema = z.object({
  email: z.string().email("Invalid email"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(10, "Invalid phone number"),
  firebaseUid: z.string().min(1, "Firebase UID is required"),
});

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

export async function POST(request: NextRequest) {
  try {
    // Verify Firebase token
    const firebaseUid = await getFirebaseUserFromToken(request);
    if (!firebaseUid) {
      return unauthorizedResponse();
    }

    await connectDB();

    const body = await request.json();

    // Validate input
    const validatedData = registerSchema.parse(body);

    // Ensure the Firebase UID matches
    if (validatedData.firebaseUid !== firebaseUid) {
      return errorResponse("Firebase UID mismatch", 401);
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [
        { email: validatedData.email },
        { firebaseUid: validatedData.firebaseUid },
      ],
    });

    if (existingUser) {
      return errorResponse("User already exists with this email", 409);
    }

    // Create new user (password handled by Firebase, not stored in DB)
    const user = await User.create({
      firebaseUid: validatedData.firebaseUid,
      email: validatedData.email,
      firstName: validatedData.firstName,
      lastName: validatedData.lastName,
      phone: validatedData.phone,
      role: "user",
    });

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
      "User registered successfully",
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.errors[0].message, 400);
    }
    console.error("Register error:", error);
    return serverErrorResponse("Failed to register user");
  }
}
