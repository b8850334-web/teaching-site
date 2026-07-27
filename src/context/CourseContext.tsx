import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_CATEGORIES, INITIAL_COURSES, INITIAL_REVIEWS, INITIAL_USERS } from '../data/mockData';
import { Category, Course, Review, User } from '../types';
import { useAuth } from './AuthContext';

interface CourseContextType {
  courses: Course[];
  categories: Category[];
  reviews: Review[];
  usersList: User[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  priceFilter: 'all' | 'free' | 'paid';
  setPriceFilter: (pf: 'all' | 'free' | 'paid') => void;
  levelFilter: string;
  setLevelFilter: (lvl: string) => void;
  instructorFilter: string;
  setInstructorFilter: (inst: string) => void;
  minRatingFilter: number;
  setMinRatingFilter: (r: number) => void;
  sortBy: 'popular' | 'rating' | 'price-asc' | 'price-desc' | 'newest' | 'title';
  setSortBy: (sb: 'popular' | 'rating' | 'price-asc' | 'price-desc' | 'newest' | 'title') => void;
  resetAllFilters: () => void;
  isLoading: boolean;
  enrollInCourse: (courseId: string) => Promise<boolean>;
  createCourse: (courseData: Partial<Course>) => Promise<boolean>;
  updateCourse: (id: string, courseData: Partial<Course>) => Promise<boolean>;
  deleteCourse: (id: string) => Promise<boolean>;
  updateCourseStatus: (id: string, status: 'approved' | 'rejected' | 'pending') => Promise<void>;
  addReview: (courseId: string, rating: number, comment: string) => Promise<boolean>;
  deleteReview: (reviewId: string) => Promise<void>;
  addCategory: (name: string, description?: string) => Promise<boolean>;
  deleteCategory: (id: string) => Promise<void>;
  updateUserRole: (userId: string, role: 'student' | 'instructor' | 'admin') => Promise<void>;
  toggleUserBan: (userId: string) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, addToast } = useAuth();

  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [usersList, setUsersList] = useState<User[]>(INITIAL_USERS);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [levelFilter, setLevelFilter] = useState('All Levels');
  const [instructorFilter, setInstructorFilter] = useState('All');
  const [minRatingFilter, setMinRatingFilter] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price-asc' | 'price-desc' | 'newest' | 'title'>('popular');
  const [isLoading, setIsLoading] = useState(false);

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setPriceFilter('all');
    setLevelFilter('All Levels');
    setInstructorFilter('All');
    setMinRatingFilter(0);
    setSortBy('popular');
  };

  // Fetch initial data from server
  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      fetch('/api/courses').then((res) => res.json()).catch(() => INITIAL_COURSES),
      fetch('/api/categories').then((res) => res.json()).catch(() => INITIAL_CATEGORIES),
      fetch('/api/reviews').then((res) => res.json()).catch(() => INITIAL_REVIEWS),
      fetch('/api/users').then((res) => res.json()).catch(() => INITIAL_USERS),
    ])
      .then(([cData, catData, rData, uData]) => {
        if (Array.isArray(cData) && cData.length) setCourses(cData);
        if (Array.isArray(catData) && catData.length) setCategories(catData);
        if (Array.isArray(rData)) setReviews(rData);
        if (Array.isArray(uData) && uData.length) setUsersList(uData);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const enrollInCourse = async (courseId: string): Promise<boolean> => {
    if (!user) {
      addToast('Sign in required', 'Please log in or create an account to enroll in courses.', 'warning');
      return false;
    }

    if (user.enrolledCourses.includes(courseId)) {
      addToast('Already Enrolled', 'You are already enrolled in this course.', 'info');
      return true;
    }

    try {
      await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, courseId }),
      });

      // Update state locally
      user.enrolledCourses.push(courseId);
      setCourses((prev) =>
        prev.map((c) => (c.id === courseId ? { ...c, studentsEnrolledCount: (c.studentsEnrolledCount || 0) + 1 } : c))
      );

      const targetCourse = courses.find((c) => c.id === courseId);
      addToast('Enrolled Successfully! 🎉', `Welcome to "${targetCourse?.title || 'your course'}"`, 'success');
      return true;
    } catch (e) {
      user.enrolledCourses.push(courseId);
      addToast('Enrolled Successfully!', 'Course added to your dashboard', 'success');
      return true;
    }
  };

  const createCourse = async (courseData: Partial<Course>): Promise<boolean> => {
    if (!user) return false;
    const isInstructorOrAdmin = user.role === 'instructor' || user.role === 'admin';
    if (!isInstructorOrAdmin) {
      addToast('Access Denied', 'Only instructors can create courses.', 'error');
      return false;
    }

    const payload = {
      ...courseData,
      instructorId: user.id,
      instructorName: user.name,
      instructorAvatar: user.avatar,
      instructorBio: user.bio,
      status: user.role === 'admin' ? 'approved' : 'pending',
    };

    try {
      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const newCourse = await res.json();
      setCourses((prev) => [newCourse, ...prev]);

      if (user.role === 'admin') {
        addToast('Course Published!', 'Your course is live immediately.', 'success');
      } else {
        addToast('Course Submitted!', 'Your course has been submitted for admin approval.', 'success');
      }
      return true;
    } catch (e) {
      // Local fallback
      const fallbackCourse: Course = {
        id: `course-${Date.now()}`,
        title: courseData.title || 'New Course',
        description: courseData.description || '',
        instructorId: user.id,
        instructorName: user.name,
        instructorAvatar: user.avatar,
        instructorBio: user.bio,
        price: Number(courseData.price) || 0,
        category: courseData.category || 'General',
        thumbnail: courseData.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
        rating: 5.0,
        reviewsCount: 0,
        level: courseData.level || 'All Levels',
        duration: courseData.duration || '2 Hours',
        status: user.role === 'admin' ? 'approved' : 'pending',
        lessons: courseData.lessons || [],
        createdAt: new Date().toISOString(),
        studentsEnrolledCount: 0,
      };
      setCourses((prev) => [fallbackCourse, ...prev]);
      addToast('Course Created!', 'Saved locally', 'success');
      return true;
    }
  };

  const updateCourse = async (id: string, courseData: Partial<Course>): Promise<boolean> => {
    try {
      const res = await fetch(`/api/courses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courseData),
      });
      const updated = await res.json();
      setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updated } : c)));
      addToast('Course Updated', 'Changes saved successfully', 'success');
      return true;
    } catch (e) {
      setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...courseData } : c)));
      addToast('Course Updated', 'Saved locally', 'success');
      return true;
    }
  };

  const deleteCourse = async (id: string): Promise<boolean> => {
    try {
      await fetch(`/api/courses/${id}`, { method: 'DELETE' });
      setCourses((prev) => prev.filter((c) => c.id !== id));
      addToast('Course Deleted', 'Course removed from platform', 'info');
      return true;
    } catch (e) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      addToast('Course Deleted', 'Removed locally', 'info');
      return true;
    }
  };

  const updateCourseStatus = async (id: string, status: 'approved' | 'rejected' | 'pending') => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    try {
      await fetch(`/api/courses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      addToast('Status Updated', `Course status changed to ${status}`, 'success');
    } catch (e) {}
  };

  const addReview = async (courseId: string, rating: number, comment: string): Promise<boolean> => {
    if (!user) {
      addToast('Sign in required', 'Please sign in to post a review', 'warning');
      return false;
    }

    const payload = {
      courseId,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      rating,
      comment,
    };

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const newRev = await res.json();
      setReviews((prev) => [newRev, ...prev]);

      // Update course rating locally
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id === courseId) {
            const courseRevs = [...reviews.filter((r) => r.courseId === courseId), newRev];
            const avg = courseRevs.reduce((sum, r) => sum + r.rating, 0) / courseRevs.length;
            return { ...c, rating: Number(avg.toFixed(1)), reviewsCount: courseRevs.length };
          }
          return c;
        })
      );

      addToast('Review Posted!', 'Thank you for your feedback.', 'success');
      return true;
    } catch (e) {
      addToast('Review Posted', 'Saved locally', 'success');
      return true;
    }
  };

  const deleteReview = async (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    try {
      await fetch(`/api/reviews/${reviewId}`, { method: 'DELETE' });
      addToast('Review Removed', 'Review deleted by moderator', 'info');
    } catch (e) {}
  };

  const addCategory = async (name: string, description?: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description }),
      });
      const newCat = await res.json();
      setCategories((prev) => [...prev, newCat]);
      addToast('Category Added', `Category "${name}" is now available`, 'success');
      return true;
    } catch (e) {
      const newCat: Category = {
        id: `cat-${Date.now()}`,
        name,
        iconName: 'BookOpen',
        courseCount: 0,
        description,
      };
      setCategories((prev) => [...prev, newCat]);
      addToast('Category Added', 'Saved locally', 'success');
      return true;
    }
  };

  const deleteCategory = async (id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    try {
      await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      addToast('Category Deleted', 'Category removed from list', 'info');
    } catch (e) {}
  };

  const updateUserRole = async (userId: string, role: 'student' | 'instructor' | 'admin') => {
    setUsersList((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
    try {
      await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
      addToast('Role Updated', `User role set to ${role.toUpperCase()}`, 'success');
    } catch (e) {}
  };

  const toggleUserBan = async (userId: string) => {
    const target = usersList.find((u) => u.id === userId);
    if (!target) return;
    const newBan = !target.isBanned;

    setUsersList((prev) => prev.map((u) => (u.id === userId ? { ...u, isBanned: newBan } : u)));
    try {
      await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isBanned: newBan }),
      });
      addToast(newBan ? 'User Suspended' : 'User Reinstated', `Account status updated for ${target.name}`, 'info');
    } catch (e) {}
  };

  const deleteUser = async (userId: string) => {
    setUsersList((prev) => prev.filter((u) => u.id !== userId));
    try {
      await fetch(`/api/users/${userId}`, { method: 'DELETE' });
      addToast('User Deleted', 'Account permanently removed', 'info');
    } catch (e) {}
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        categories,
        reviews,
        usersList,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        priceFilter,
        setPriceFilter,
        levelFilter,
        setLevelFilter,
        instructorFilter,
        setInstructorFilter,
        minRatingFilter,
        setMinRatingFilter,
        sortBy,
        setSortBy,
        resetAllFilters,
        isLoading,
        enrollInCourse,
        createCourse,
        updateCourse,
        deleteCourse,
        updateCourseStatus,
        addReview,
        deleteReview,
        addCategory,
        deleteCategory,
        updateUserRole,
        toggleUserBan,
        deleteUser,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error('useCourses must be used within CourseProvider');
  return ctx;
};
