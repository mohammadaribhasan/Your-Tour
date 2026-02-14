import { NextRequest } from "next/server";
import connectDB from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { getCurrentUser } from "@/lib/auth";
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  serverErrorResponse,
} from "@/lib/api";
import { z } from "zod";

// Validation schema for creating appointment
const bookingSchema = z.object({
  doctorName: z.string().min(1, "Doctor name is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  notes: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return unauthorizedResponse();
    }

    await connectDB();

    // Get query parameters
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");
    const status = searchParams.get("status");
    const doctorName = searchParams.get("doctorName");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") === "asc" ? 1 : -1;

    // Build query filter
    const filter: any = {};
    if (currentUser.role === "user") {
      filter.userId = currentUser.userId;
    }
    if (status) {
      filter.status = status;
    }
    if (doctorName) {
      filter.doctorName = { $regex: doctorName, $options: "i" };
    }

    // Calculate pagination
    const skip = (page - 1) * pageSize;

    // Fetch appointments
    const appointments = await Appointment.find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(pageSize)
      .lean();

    // Get total count
    const total = await Appointment.countDocuments(filter);

    return successResponse({
      data: appointments,
      pagination: {
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("Get appointments error:", error);
    return serverErrorResponse("Failed to fetch appointments");
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return unauthorizedResponse();
    }

    await connectDB();

    const body = await request.json();

    // Validate input
    const validatedData = bookingSchema.parse(body);

    // Create appointment
    const appointment = await Appointment.create({
      userId: currentUser.userId,
      doctorName: validatedData.doctorName,
      date: validatedData.date,
      time: validatedData.time,
      notes: validatedData.notes || "",
      status: "pending",
    });

    return successResponse(appointment, "Appointment booked successfully");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.errors[0].message, 400);
    }
    console.error("Create appointment error:", error);
    return serverErrorResponse("Failed to book appointment");
  }
}
