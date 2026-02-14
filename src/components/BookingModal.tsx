"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useBookingForm } from "@/hooks/useBookingForm";
import { Button } from "./Button";
import { FormInput } from "./FormInput";
import { FormTextarea } from "./FormTextarea";
import { getTodayDate } from "@/lib/utils";

const bookingSchema = z.object({
  doctorName: z.string().min(1, "Doctor name is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  notes: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function BookingModal({
  onClose,
  onSuccess,
}: BookingModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      date: getTodayDate(),
    },
  });

  const { bookAppointment } = useBookingForm();

  const onSubmit = async (data: BookingFormData) => {
    const result = await bookAppointment(data);
    if (result) {
      onSuccess();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div
        className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Book Appointment
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              label="Doctor Name"
              placeholder="e.g., Dr. Smith"
              {...register("doctorName")}
              error={errors.doctorName?.message}
            />

            <FormInput
              label="Appointment Date"
              type="date"
              {...register("date")}
              error={errors.date?.message}
              helperText="Select a future date"
            />

            <FormInput
              label="Appointment Time"
              type="time"
              {...register("time")}
              error={errors.time?.message}
            />

            <FormTextarea
              label="Notes (Optional)"
              placeholder="Any additional information..."
              rows={3}
              {...register("notes")}
              error={errors.notes?.message}
            />

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={onClose}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                isLoading={isSubmitting}
                disabled={isSubmitting}
                className="flex-1"
              >
                Book Appointment
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
