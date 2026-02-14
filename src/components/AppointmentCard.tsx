"use client";

import React from "react";
import { AppointmentType } from "@/types";
import { Card } from "./Card";
import { Button } from "./Button";
import { formatDateTime, getStatusColor } from "@/lib/utils";

interface AppointmentCardProps {
  appointment: AppointmentType;
  onEdit?: () => void;
  onDelete?: () => void;
  onDetails?: () => void;
  isLoading?: boolean;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  onEdit,
  onDelete,
  onDetails,
  isLoading = false,
}) => {
  return (
    <Card className="flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">
            Dr. {appointment.doctorName}
          </h3>
          <p className="text-gray-600 mt-1">
            {formatDateTime(appointment.date, appointment.time)}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}
        >
          {appointment.status.charAt(0).toUpperCase() +
            appointment.status.slice(1)}
        </span>
      </div>

      {appointment.notes && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 font-medium">Notes:</p>
          <p className="text-sm text-gray-700 mt-1">{appointment.notes}</p>
        </div>
      )}

      <div className="flex gap-2 mt-auto pt-4">
        {onDetails && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onDetails}
            disabled={isLoading}
          >
            Details
          </Button>
        )}
        {onEdit && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onEdit}
            disabled={isLoading}
          >
            Edit
          </Button>
        )}
        {onDelete && (
          <Button
            variant="danger"
            size="sm"
            onClick={onDelete}
            isLoading={isLoading}
          >
            Delete
          </Button>
        )}
      </div>
    </Card>
  );
};
