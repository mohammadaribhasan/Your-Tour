import { NextRequest } from "next/server";
import { successResponse } from "@/lib/api";

/**
 * Logout endpoint
 * Note: Firebase handles logout on the client side via signOut()
 * This endpoint is kept for API consistency
 */
export async function POST(request: NextRequest) {
  try {
    // Firebase logout is handled client-side
    // This endpoint can be used for server-side cleanup if needed
    return successResponse(null, "Logout successful");
  } catch (error) {
    console.error("Logout error:", error);
    return successResponse(null, "Logout completed");
  }
}
