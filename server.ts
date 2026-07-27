import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { INITIAL_CATEGORIES, INITIAL_COURSES, INITIAL_REVIEWS, INITIAL_SITE_SETTINGS, INITIAL_USERS } from './src/data/mockData';
import { Category, Course, Review, SiteSettings, User } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data persistence store (initialized from seed data)
  let users: User[] = [...INITIAL_USERS];
  let courses: Course[] = [...INITIAL_COURSES];
  let categories: Category[] = [...INITIAL_CATEGORIES];
  let reviews: Review[] = [...INITIAL_REVIEWS];
  let siteSettings: SiteSettings = { ...INITIAL_SITE_SETTINGS };

  // --- REST API ENDPOINTS ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), app: 'Ilm Ki Dunya' });
  });

  // Site Settings
  app.get('/api/settings', (req, res) => {
    res.json(siteSettings);
  });

  app.put('/api/settings', (req, res) => {
    siteSettings = { ...siteSettings, ...req.body };
    res.json({ success: true, settings: siteSettings });
  });

  // Auth: Login
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase());
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    if (user.isBanned) {
      return res.status(403).json({ message: 'Your account has been suspended by an administrator.' });
    }
    return res.json({
      token: `mock-jwt-token-${user.id}-${Date.now()}`,
      user,
    });
  });

  // Auth: Signup
  app.post('/api/auth/signup', (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ message: 'A user with this email address already exists.' });
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role: role || 'student',
      avatar: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&q=80&w=250`,
      bio: 'Lifelong learner on Ilm Ki Dunya platform.',
      enrolledCourses: [],
      completedLessons: {},
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    return res.json({
      token: `mock-jwt-token-${newUser.id}-${Date.now()}`,
      user: newUser,
    });
  });

  // Courses List
  app.get('/api/courses', (req, res) => {
    const { category, search, status, instructorId } = req.query;
    let filtered = [...courses];

    if (status) {
      filtered = filtered.filter((c) => c.status === status);
    }
    if (category && category !== 'All') {
      filtered = filtered.filter((c) => c.category.toLowerCase() === String(category).toLowerCase());
    }
    if (instructorId) {
      filtered = filtered.filter((c) => c.instructorId === instructorId);
    }
    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(
        (c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.instructorName.toLowerCase().includes(q)
      );
    }

    res.json(filtered);
  });

  // Single Course Details
  app.get('/api/courses/:id', (req, res) => {
    const course = courses.find((c) => c.id === req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  });

  // Create Course (Instructor / Admin)
  app.post('/api/courses', (req, res) => {
    const newCourseData = req.body;
    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title: newCourseData.title || 'Untitled Course',
      description: newCourseData.description || '',
      instructorId: newCourseData.instructorId || 'user-instructor-1',
      instructorName: newCourseData.instructorName || 'Instructor',
      instructorAvatar: newCourseData.instructorAvatar,
      instructorBio: newCourseData.instructorBio,
      price: Number(newCourseData.price) || 0,
      category: newCourseData.category || 'General',
      thumbnail: newCourseData.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
      rating: 5.0,
      reviewsCount: 0,
      level: newCourseData.level || 'All Levels',
      duration: newCourseData.duration || '2 Hours • 5 Lessons',
      status: newCourseData.status || 'pending', // Requires admin approval by default unless admin
      lessons: newCourseData.lessons || [],
      studentsEnrolledCount: 0,
      createdAt: new Date().toISOString(),
      featured: !!newCourseData.featured,
    };

    courses.push(newCourse);
    res.status(201).json(newCourse);
  });

  // Update Course
  app.put('/api/courses/:id', (req, res) => {
    const idx = courses.findIndex((c) => c.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ message: 'Course not found' });
    }
    courses[idx] = { ...courses[idx], ...req.body };
    res.json(courses[idx]);
  });

  // Delete Course
  app.delete('/api/courses/:id', (req, res) => {
    courses = courses.filter((c) => c.id !== req.params.id);
    res.json({ success: true, message: 'Course deleted' });
  });

  // Enroll in Course
  app.post('/api/enroll', (req, res) => {
    const { userId, courseId } = req.body;
    const user = users.find((u) => u.id === userId);
    const course = courses.find((c) => c.id === courseId);

    if (!user || !course) {
      return res.status(404).json({ message: 'User or course not found' });
    }

    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
      course.studentsEnrolledCount = (course.studentsEnrolledCount || 0) + 1;
    }

    res.json({ success: true, user, course });
  });

  // Categories Endpoint
  app.get('/api/categories', (req, res) => {
    res.json(categories);
  });

  app.post('/api/categories', (req, res) => {
    const newCat: Category = {
      id: `cat-${Date.now()}`,
      name: req.body.name,
      iconName: req.body.iconName || 'BookOpen',
      courseCount: 0,
      description: req.body.description || '',
    };
    categories.push(newCat);
    res.status(201).json(newCat);
  });

  app.delete('/api/categories/:id', (req, res) => {
    categories = categories.filter((cat) => cat.id !== req.params.id);
    res.json({ success: true });
  });

  // Reviews Endpoint
  app.get('/api/reviews', (req, res) => {
    const { courseId } = req.query;
    if (courseId) {
      return res.json(reviews.filter((r) => r.courseId === courseId));
    }
    res.json(reviews);
  });

  app.post('/api/reviews', (req, res) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      courseId: req.body.courseId,
      userId: req.body.userId,
      userName: req.body.userName,
      userAvatar: req.body.userAvatar,
      rating: Number(req.body.rating) || 5,
      comment: req.body.comment,
      createdAt: new Date().toISOString(),
      approved: true,
    };
    reviews.push(newRev);

    // Recalculate course rating
    const course = courses.find((c) => c.id === req.body.courseId);
    if (course) {
      const courseRevs = reviews.filter((r) => r.courseId === course.id);
      const avg = courseRevs.reduce((sum, r) => sum + r.rating, 0) / courseRevs.length;
      course.rating = Number(avg.toFixed(1));
      course.reviewsCount = courseRevs.length;
    }

    res.status(201).json(newRev);
  });

  app.delete('/api/reviews/:id', (req, res) => {
    reviews = reviews.filter((r) => r.id !== req.params.id);
    res.json({ success: true });
  });

  // Admin Users Management
  app.get('/api/users', (req, res) => {
    res.json(users);
  });

  app.put('/api/users/:id', (req, res) => {
    const idx = users.findIndex((u) => u.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ message: 'User not found' });
    }
    users[idx] = { ...users[idx], ...req.body };
    res.json(users[idx]);
  });

  app.delete('/api/users/:id', (req, res) => {
    users = users.filter((u) => u.id !== req.params.id);
    res.json({ success: true });
  });

  // --- VITE / STATIC FILE SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
