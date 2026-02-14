"use client";

import useSWR from "swr";
import { AppointmentType, PaginatedResponse } from "@/types";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface UseAppointmentsParams {
  page?: number;
  pageSize?: number;
  status?: string;
  doctorName?: string;
  sortBy?: string;
  sortOrder?: string;
}

export function useAppointments(params?: UseAppointmentsParams) {
  const page = params?.page || 1;
  const pageSize = params?.pageSize || 10;
  const status = params?.status;
  const doctorName = params?.doctorName;
  const sortBy = params?.sortBy || "createdAt";
  const sortOrder = params?.sortOrder || "desc";

  const queryParams = new URLSearchParams();
  queryParams.append("page", page.toString());
  queryParams.append("pageSize", pageSize.toString());
  queryParams.append("sortBy", sortBy);
  queryParams.append("sortOrder", sortOrder);
  if (status) queryParams.append("status", status);
  if (doctorName) queryParams.append("doctorName", doctorName);

  const { data, error, isLoading, mutate } = useSWR<
    PaginatedResponse<AppointmentType>
  >(`/api/appointments?${queryParams.toString()}`, fetcher);

  return {
    appointments: data?.data || [],
    pagination: data?.pagination,
    isLoading,
    error,
    mutate,
  };
}
