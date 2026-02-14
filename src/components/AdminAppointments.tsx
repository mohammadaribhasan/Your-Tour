"use client";

import { useState } from "react";
import { useAppointments } from "@/hooks/useAppointments";
import { useAppointmentActions } from "@/hooks/useAppointmentActions";
import { Card } from "./Card";
import { Button } from "./Button";
import { FormInput } from "./FormInput";
import { FormSelect } from "./FormSelect";
import { AppointmentCard } from "./AppointmentCard";
import { Pagination } from "./Pagination";
import { Loading } from "./Loading";
import { EmptyState } from "./EmptyState";
import { motion } from "framer-motion";

export default function AdminAppointments() {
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

  const {
    updateAppointment,
    deleteAppointment,
    isLoading: isActioning,
  } = useAppointmentActions();

  if (isLoading) {
    return <Loading message="Loading appointments..." />;
  }

  const handleStatusChange = async (
    appointmentId: string,
    newStatus: string,
  ) => {
    await updateAppointment(appointmentId, { status: newStatus });
    window.location.reload();
  };

  const handleDelete = async (appointmentId: string) => {
    if (confirm("Are you sure you want to delete this appointment?")) {
      await deleteAppointment(appointmentId);
      window.location.reload();
    }
  };

  return (
    <div>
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
                <Card className="p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Dr. {appointment.doctorName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {appointment.date} at {appointment.time}
                      </p>
                    </div>
                    <FormSelect
                      options={[
                        { value: "pending", label: "Pending" },
                        { value: "confirmed", label: "Confirmed" },
                        { value: "cancelled", label: "Cancelled" },
                      ]}
                      value={appointment.status}
                      onChange={(e) =>
                        handleStatusChange(appointment._id!, e.target.value)
                      }
                    />
                  </div>
                  {appointment.notes && (
                    <p className="text-sm text-gray-600 mb-4">
                      {appointment.notes}
                    </p>
                  )}
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(appointment._id!)}
                    isLoading={isActioning}
                  >
                    Delete
                  </Button>
                </Card>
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
          description="There are no appointments matching your filters."
        />
      )}
    </div>
  );
}
