/**
 * Types for mock/display data. Aligned with API shapes where used by components.
 */

export interface MockProgram {
  _id: string;
  name: string;
  description: string;
  image?: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  isActive: boolean;
}

export interface MockTrainerUser {
  firstName: string;
  lastName: string;
  avatar?: string;
}

export interface MockTrainer {
  _id: string;
  specialization: string;
  bio: string;
  isAvailable: boolean;
  userId: MockTrainerUser;
  experience?: string;
  rating?: number;
}

export interface MockMembership {
  _id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  features: string[];
  isActive: boolean;
}

export interface MockTestimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  rating: number;
  image?: string;
}

export interface MockScheduleItem {
  _id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  capacity: number;
  programName: string;
}

export interface MockGalleryItem {
  id: string;
  src: string;
  alt: string;
}

export interface MockBlogPost {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  image?: string;
  date: string;
  category: string;
}
