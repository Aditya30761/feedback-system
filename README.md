# Student Feedback Management System

A complete React-based web application for managing student feedback with role-based access control (Admin & Student). Built with React + Vite, Tailwind CSS, and localStorage for data persistence.

## Features

### 🎯 Core Features
- **Role-Based Authentication**: Secure login/registration with Admin and Student roles
- **Student Dashboard**: Submit feedback for courses, instructors, and services
- **Admin Dashboard**: View analytics, manage feedback, categories, and users
- **Real-time Analytics**: Beautiful charts and statistics using Recharts
- **LocalStorage Persistence**: All data stored locally in browser
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, animated interface with Tailwind CSS

### 📊 Student Features
- Submit feedback with ratings (1-5 stars) and text comments
- View personal feedback statistics
- See rating distribution and category breakdown charts

### 🔧 Admin Features
- View comprehensive analytics dashboard
- Manage all feedback submissions
- Create, edit, and delete feedback categories
- Manage users (view and delete)
- Filter and search feedback
- View trends and insights

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library for analytics
- **Lucide React** - Icon library
- **localStorage** - Data persistence

## Project Structure

```
src/
├── components/
│   ├── admin/
│   │   ├── Analytics.jsx
│   │   ├── CategoryManagement.jsx
│   │   ├── FeedbackManagement.jsx
│   │   └── UserManagement.jsx
│   ├── student/
│   │   ├── FeedbackForm.jsx
│   │   └── FeedbackStats.jsx
│   └── Sidebar.jsx
├── contexts/
│   └── AuthContext.jsx
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── admin/
│   │   └── AdminDashboard.jsx
│   ├── student/
│   │   └── StudentDashboard.jsx
│   └── LandingPage.jsx
├── utils/
│   └── storage.js
├── App.jsx
├── main.jsx
└── index.css
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

The application will open at `http://localhost:3000`

## Default Credentials

A default admin account is automatically created on first load:

- **Email**: `admin@feedback.com`
- **Password**: `admin123`
- **Role**: Admin

## Data Storage

All data is stored in browser localStorage with the following keys:

- `users` - All registered users
- `currentUser` - Currently logged-in user
- `feedback` - All feedback submissions
- `feedbackCategories` - Feedback categories (Courses, Instructors, Services)

### Data Structure Examples

**User Object:**
```json
{
  "id": "1",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password",
  "role": "Student",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

**Feedback Object:**
```json
{
  "id": "1",
  "categoryId": "1",
  "categoryName": "Mathematics",
  "categoryType": "course",
  "rating": "5",
  "feedback": "Great course!",
  "studentId": "1",
  "studentName": "John Doe",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

**Category Object:**
```json
{
  "id": "1",
  "name": "Mathematics",
  "type": "course",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Usage Guide

### For Students

1. **Register/Login**: Create an account or login with existing credentials
2. **Submit Feedback**: 
   - Select a category (Course/Instructor/Service)
   - Choose a rating (1-5 stars)
   - Write your feedback
   - Submit
3. **View Statistics**: Check your personal feedback statistics and charts

### For Admins

1. **Login**: Use admin credentials to access admin dashboard
2. **Analytics**: View comprehensive analytics including:
   - Total feedback count
   - Average ratings
   - Rating distribution
   - Category breakdown
   - Recent trends
3. **Manage Feedback**: View, search, filter, and delete feedback
4. **Manage Categories**: Add, edit, or delete feedback categories
5. **Manage Users**: View all users and delete accounts (except your own)

## Protected Routes

- `/student/dashboard` - Only accessible to Students
- `/admin/dashboard` - Only accessible to Admins
- Unauthorized users are redirected to the landing page

## Features in Detail

### Authentication
- Secure login/registration
- Password validation (minimum 6 characters)
- Email validation
- Role-based redirect after login
- Persistent sessions using localStorage

### Student Dashboard
- Tabbed interface (Submit Feedback / Statistics)
- Dynamic category selection
- Interactive rating buttons
- Real-time feedback submission
- Personal statistics with charts

### Admin Dashboard
- Multi-tab interface (Analytics / Feedback / Categories / Users)
- Comprehensive analytics with multiple chart types
- Advanced filtering and search
- CRUD operations for categories
- User management with role indicators

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- All data persists in localStorage
- No backend required
- Authentication is client-side only
- Data is cleared when browser cache is cleared
- For production, consider migrating to a backend API

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check the code comments or create an issue in the repository.

---

**Built with ❤️ using React + Vite + Tailwind CSS**

