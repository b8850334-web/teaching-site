export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  enrolledCourses: string[]; // course IDs
  completedLessons: Record<string, string[]>; // courseId -> array of completed lesson IDs
  createdAt: string;
  isBanned?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  content?: string;
  isFreePreview?: boolean;
}

export type CourseStatus = 'approved' | 'pending' | 'rejected';
export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export interface Course {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  instructorName: string;
  instructorAvatar?: string;
  instructorBio?: string;
  scholar?: string;
  arabicText?: string;
  translation?: string;
  subCategory?: 'Quran' | 'Hadith' | 'Fiqh' | 'Seerah' | 'Akhlaq' | 'Duas' | string;
  mediaUrl?: string;
  isDeen?: boolean;
  price: number; // 0 for Free
  category: string;
  thumbnail: string;
  rating: number;
  reviewsCount: number;
  level: CourseLevel;
  duration: string;
  status: CourseStatus;
  lessons: Lesson[];
  createdAt: string;
  studentsEnrolledCount: number;
  featured?: boolean;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
  approved: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  courseCount: number;
  description?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  heroHeadline: string;
  heroSubtext: string;
  contactEmail: string;
  contactPhone: string;
  location: string;
  facebookUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  announcementText?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}
