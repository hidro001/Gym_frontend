export type UserRole = 'admin' | 'member' | 'trainer';

export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Trainer {
  _id: string;
  userId: User | string;
  specialization: string;
  bio: string;
  certifications: string[];
  availability: Array<{ dayOfWeek: number; startTime: string; endTime: string }>;
  hourlyRate?: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Program {
  _id: string;
  name: string;
  description: string;
  image?: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Membership {
  _id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  features: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Booking {
  _id: string;
  memberId: User | string;
  trainerId: Trainer | string;
  programId?: Program | string;
  date: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutSchedule {
  _id: string;
  programId: Program | string;
  trainerId: Trainer | string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  capacity: number;
  isActive: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  [key: string]: T | boolean | string | undefined;
}
