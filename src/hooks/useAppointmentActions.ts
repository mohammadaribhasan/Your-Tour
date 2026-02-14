"use client";

import { useState, useCallback } from "react";
import toast from "react-hot-toast";

interface UpdateAppointmentData {
  status?: string;
  notes?: string;
  doctorName?: string;
  date?: string;
  time?: string;
}

export function useAppointmentActions() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateAppointment = useCallback(
    async (appointmentId: string, updates: UpdateAppointmentData) => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/appointments/${appointmentId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updates),
        });

        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.error || "Failed to update appointment");
        }

        toast.success("Appointment updated successfully!");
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

  const deleteAppointment = useCallback(async (appointmentId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/appointments/${appointmentId}`, {
        method: "DELETE",
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to delete appointment");
      }

      toast.success("Appointment deleted successfully!");
      return true;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong";
      setError(errorMessage);
      toast.error(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    updateAppointment,
    deleteAppointment,
    isLoading,
    error,
    setError,
  };
}
