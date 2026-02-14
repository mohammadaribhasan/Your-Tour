import { NextRequest } from "next/server";
import { Types } from "mongoose";
import connectDB from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { getCurrentUser } from "@/lib/auth";
import {
  successResponse,
  errorResponse,
  unauthorizedResponse,
  forbiddenResponse,
  notFoundResponse,
  serverErrorResponse,
} from "@/lib/api";
import { z } from "zod";

// Validation schema for updating appointment
const updateSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled"]).optional(),
  notes: z.string().optional(),
  doctorName: z.string().optional(),
  date: z.string().optional(),
  time: z.string().optional(),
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

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return notFoundResponse();
    }

    // Check authorization
    if (
      currentUser.role === "user" &&
      appointment.userId.toString() !== currentUser.userId
    ) {
      return forbiddenResponse();
    }

    return successResponse(appointment);
  } catch (error) {
    console.error("Get appointment error:", error);
    return serverErrorResponse("Failed to fetch appointment");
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
    const validatedData = updateSchema.parse(body);

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return notFoundResponse();
    }

    // Check authorization
    if (
      currentUser.role === "user" &&
      appointment.userId.toString() !== currentUser.userId
    ) {
      return forbiddenResponse();
    }

    // Update appointment
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      validatedData,
      { new: true },
    );

    return successResponse(
      updatedAppointment,
      "Appointment updated successfully",
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.errors[0].message, 400);
    }
    console.error("Update appointment error:", error);
    return serverErrorResponse("Failed to update appointment");
  }
}

export async function DELETE(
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

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return notFoundResponse();
    }

    // Check authorization
    if (
      currentUser.role === "user" &&
      appointment.userId.toString() !== currentUser.userId
    ) {
      return forbiddenResponse();
    }

    await Appointment.findByIdAndDelete(id);

    return successResponse(null, "Appointment deleted successfully");
  } catch (error) {
    console.error("Delete appointment error:", error);
    return serverErrorResponse("Failed to delete appointment");
  }
}
