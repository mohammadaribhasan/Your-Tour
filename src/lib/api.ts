import { NextResponse } from "next/server";
import { ApiResponse } from "@/types";

/**
 * Create a successful API response
 */
export function successResponse<T>(
  data: T,
  message: string = "Success",
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
    },
    { status: 200 },
  );
}

/**
 * Create an error API response
 */
export function errorResponse(
  error: string,
  status: number = 400,
): NextResponse<ApiResponse<null>> {
  return NextResponse.json(
    {
      success: false,
      error,
    },
    { status },
  );
}

/**
 * Create a 401 unauthorized response
 */
export function unauthorizedResponse(): NextResponse<ApiResponse<null>> {
  return NextResponse.json(
    {
      success: false,
      error: "Unauthorized",
    },
    { status: 401 },
  );
}

/**
 * Create a 403 forbidden response
 */
export function forbiddenResponse(): NextResponse<ApiResponse<null>> {
  return NextResponse.json(
    {
      success: false,
      error: "Forbidden",
    },
    { status: 403 },
  );
}

/**
 * Create a 404 not found response
 */
export function notFoundResponse(): NextResponse<ApiResponse<null>> {
  return NextResponse.json(
    {
      success: false,
      error: "Not found",
    },
    { status: 404 },
  );
}

/**
 * Create a 500 server error response
 */
export function serverErrorResponse(
  error: string = "Internal server error",
): NextResponse<ApiResponse<null>> {
  return NextResponse.json(
    {
      success: false,
      error,
    },
    { status: 500 },
  );
}
