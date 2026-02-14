import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { User } from "@/models/User";
import { getCurrentUser } from "@/lib/auth";
import {
  successResponse,
  unauthorizedResponse,
  forbiddenResponse,
  errorResponse,
  serverErrorResponse,
} from "@/lib/api";
import { z } from "zod";

// Validation schema for updating user role
const updateUserSchema = z.object({
  role: z.enum(["user", "admin"]).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return unauthorizedResponse();
    }

    // Only admins can view all users
    if (currentUser.role !== "admin") {
      return forbiddenResponse();
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");
    const search = searchParams.get("search");

    // Build query filter
    const filter: any = {};
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    // Calculate pagination
    const skip = (page - 1) * pageSize;

    // Fetch users
    const users = await User.find(filter)
      .select("-password")
      .skip(skip)
      .limit(pageSize)
      .lean();

    // Get total count
    const total = await User.countDocuments(filter);

    return successResponse({
      data: users,
      pagination: {
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("Get users error:", error);
    return serverErrorResponse("Failed to fetch users");
  }
}
