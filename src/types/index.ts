// User Types
export interface UserType {
  _id?: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: "user" | "admin";
  createdAt?: Date;
  updatedAt?: Date;
}

// Appointment Types
export interface AppointmentType {
  _id?: string;
  userId: string;
  doctorName: string;
  date: string; // ISO 8601 format
  time: string; // HH:MM format
  status: "pending" | "confirmed" | "cancelled";
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phone: string;
}

export interface BookingFormData {
  doctorName: string;
  date: string;
  time: string;
  notes?: string;
}

// Pagination Types
export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
  error?: string;
}
