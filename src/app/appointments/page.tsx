"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useAppointments } from "@/hooks/useAppointments";
import { useAppointmentActions } from "@/hooks/useAppointmentActions";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { FormInput } from "@/components/FormInput";
import { FormSelect } from "@/components/FormSelect";
import { AppointmentCard } from "@/components/AppointmentCard";
import { Pagination } from "@/components/Pagination";
import { Loading } from "@/components/Loading";
import { EmptyState } from "@/components/EmptyState";
import { motion } from "framer-motion";
import BookingModal from "@/components/BookingModal";
import { AppointmentType } from "@/types";

export default function AppointmentsPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const { appointments, pagination, isLoading } = useAppointments({
    page,
    pageSize: 10,
    status: status || undefined,
    doctorName: doctorName || undefined,
    sortBy,
    sortOrder,
  });

  const { deleteAppointment, isLoading: isDeleting } = useAppointmentActions();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [authLoading, isAuthenticated, router]);

  if (authLoading || isLoading) {
    return <Loading message="Loading appointments..." />;
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleDelete = async (appointmentId: string) => {
    if (confirm("Are you sure you want to delete this appointment?")) {
      await deleteAppointment(appointmentId);
      // Refetch appointments
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                My Appointments
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your doctor appointments
              </p>
            </div>
            <Button size="lg" onClick={() => setIsBookingOpen(true)}>
              + Book Appointment
            </Button>
          </div>

          {/* Filters */}
          <Card className="mb-6 p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <FormInput
                placeholder="Search doctor name..."
                value={doctorName}
                onChange={(e) => {
                  setDoctorName(e.target.value);
                  setPage(1);
                }}
              />
              <FormSelect
                options={[
                  { value: "", label: "All Statuses" },
                  { value: "pending", label: "Pending" },
                  { value: "confirmed", label: "Confirmed" },
                  { value: "cancelled", label: "Cancelled" },
                ]}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
              />
              <FormSelect
                options={[
                  { value: "createdAt", label: "Date Created" },
                  { value: "date", label: "Appointment Date" },
                  { value: "doctorName", label: "Doctor Name" },
                ]}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              />
              <FormSelect
                options={[
                  { value: "desc", label: "Descending" },
                  { value: "asc", label: "Ascending" },
                ]}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              />
            </div>
          </Card>

          {/* Appointments List */}
          {appointments.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {appointments.map((appointment, index) => (
                  <motion.div
                    key={appointment._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <AppointmentCard
                      appointment={appointment}
                      onDelete={() => handleDelete(appointment._id!)}
                      isLoading={isDeleting}
                    />
                  </motion.div>
                ))}
              </div>

              {pagination && (
                <Pagination
                  pagination={pagination}
                  onPageChange={setPage}
                  isLoading={isLoading}
                />
              )}
            </>
          ) : (
            <EmptyState
              icon="📭"
              title="No appointments found"
              description="You haven't booked any appointments yet. Start by booking your first appointment!"
              actionLabel="Book Now"
              onAction={() => setIsBookingOpen(true)}
            />
          )}
        </motion.div>
      </div>

      {/* Booking Modal */}
      {isBookingOpen && (
        <BookingModal
          onClose={() => setIsBookingOpen(false)}
          onSuccess={() => {
            setIsBookingOpen(false);
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}
