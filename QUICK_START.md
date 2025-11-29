# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
The app will automatically open at `http://localhost:3000`

## 🔑 Default Login Credentials

**Admin Account:**
- Email: `admin@feedback.com`
- Password: `admin123`

## 📝 First Steps

1. **As Admin:**
   - Login with the default admin credentials
   - Explore the Analytics dashboard
   - Create feedback categories (Courses, Instructors, Services)
   - View and manage feedback

2. **As Student:**
   - Register a new student account
   - Submit feedback for different categories
   - View your personal statistics

## 🎯 Key Features to Try

### Student Features:
- ✅ Submit feedback with ratings
- ✅ View personal statistics and charts
- ✅ See rating distribution

### Admin Features:
- ✅ View comprehensive analytics
- ✅ Manage all feedback
- ✅ Create/edit/delete categories
- ✅ Manage users
- ✅ Filter and search functionality

## 💾 Data Storage

All data is stored in browser localStorage:
- Users, feedback, and categories persist across sessions
- Data is cleared when browser cache is cleared
- No backend required!

## 🛠️ Troubleshooting

**Issue: Charts not displaying?**
- Make sure recharts is installed: `npm install recharts`

**Issue: Styles not loading?**
- Ensure Tailwind CSS is properly configured
- Check that `src/index.css` is imported in `main.jsx`

**Issue: Routing not working?**
- Verify React Router is installed: `npm install react-router-dom`

## 📚 Need More Help?

Check the main `README.md` for detailed documentation.

