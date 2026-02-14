"use client";

import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import { AppointmentType, BookingFormData } from "@/types";

export function useBookingForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bookAppointment = useCallback(
    async (data: BookingFormData): Promise<AppointmentType | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/appointments", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.error || "Failed to book appointment");
        }

        toast.success("Appointment booked successfully!");
        return result.data;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Something went wrong";
        setError(errorMessage);
        toast.error(errorMessage);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  return {
    bookAppointment,
    isLoading,
    error,
    setError,
  };
}
