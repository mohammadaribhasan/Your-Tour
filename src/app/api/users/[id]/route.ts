import { NextRequest } from "next/server";
import { Types } from "mongoose";
import connectDB from "@/lib/db";
import { User } from "@/models/User";
import { getCurrentUser } from "@/lib/auth";
import {
  successResponse,
  unauthorizedResponse,
  forbiddenResponse,
  notFoundResponse,
  errorResponse,
  serverErrorResponse,
} from "@/lib/api";
import { z } from "zod";

// Validation schema for updating user
const updateUserSchema = z.object({
  role: z.enum(["user", "admin"]).optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return unauthorizedResponse();
    }

    await connectDB();

    const { id } = await params;

    // Validate MongoDB ID
    if (!Types.ObjectId.isValid(id)) {
      return notFoundResponse();
    }

    const user = await User.findById(id).select("-password");

    if (!user) {
      return notFoundResponse();
    }

    // Users can only see their own info, admins can see anyone
    if (currentUser.role === "user" && currentUser.userId !== id) {
      return forbiddenResponse();
    }

    return successResponse(user);
  } catch (error) {
    console.error("Get user error:", error);
    return serverErrorResponse("Failed to fetch user");
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return unauthorizedResponse();
    }

    await connectDB();

    const { id } = await params;

    // Validate MongoDB ID
    if (!Types.ObjectId.isValid(id)) {
      return notFoundResponse();
    }

    const body = await request.json();

    // Validate input
    const validatedData = updateUserSchema.parse(body);

    const user = await User.findById(id);

    if (!user) {
      return notFoundResponse();
    }

    // Users can only update their own info
    // Admins can update anyone, but only admins can change roles
    if (currentUser.role === "user" && currentUser.userId !== id) {
      return forbiddenResponse();
    }

    if (validatedData.role && currentUser.role !== "admin") {
      return forbiddenResponse();
    }

    const updatedUser = await User.findByIdAndUpdate(id, validatedData, {
      new: true,
    }).select("-password");

    return successResponse(updatedUser, "User updated successfully");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.errors[0].message, 400);
    }
    console.error("Update user error:", error);
    return serverErrorResponse("Failed to update user");
  }
}
