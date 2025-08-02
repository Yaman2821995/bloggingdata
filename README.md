# BlogSpace - Full-Stack Blogging Application

A modern, full-stack blogging web application built with Node.js, Express, SQLite, and React. Features user authentication, blog creation/editing, draft management, and a beautiful, responsive interface.

## 🚀 Features

### User Authentication
- **Secure Registration & Login**: Email/password authentication with JWT tokens
- **Password Security**: Bcrypt hashing for secure password storage
- **Protected Routes**: Access control for authenticated-only features
- **Persistent Sessions**: Auto-login with stored tokens

### Blog Management
- **Create & Edit Posts**: Rich text editor for blog content
- **Draft System**: Save posts as drafts (private) or publish them (public)
- **Tag Support**: Organize posts with comma-separated tags
- **Author Management**: Users can only edit/delete their own posts

### User Experience
- **Responsive Design**: Works perfectly on desktop and mobile
- **Modern UI**: Clean, professional interface with smooth animations
- **Real-time Feedback**: Loading states, error handling, and success messages
- **SEO Friendly**: Proper meta tags and semantic HTML

## 🛠 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **SQLite** - Lightweight database
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Custom styling with modern design

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd blogspace
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env file with your settings (optional for development)
# The default values work for local development

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup
```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will start on `http://localhost:3000`

### 4. Database Setup
The SQLite database will be automatically created when you start the backend server for the first time. The schema is initialized automatically.

## 🔧 Environment Variables

### Backend (.env)
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Database Configuration
DB_PATH=./database.sqlite

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

### Frontend
No additional environment variables are required for development. The frontend is configured to proxy API requests to `http://localhost:5000`.

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "john@example.com",
      "name": "John Doe",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get User Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

### Blog Endpoints

#### Get All Published Blogs (Public)
```http
GET /api/blogs
```

#### Get User's Blogs (Protected)
```http
GET /api/blogs/my
Authorization: Bearer <token>
```

#### Get Specific Blog
```http
GET /api/blogs/:id
Authorization: Bearer <token> (optional, required for draft posts)
```

#### Create Blog Post
```http
POST /api/blogs
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My First Blog Post",
  "content": "This is the content of my blog post...",
  "tags": "technology, web development, react",
  "status": "draft"
}
```

#### Update Blog Post
```http
PUT /api/blogs/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content...",
  "tags": "updated, tags",
  "status": "published"
}
```

#### Delete Blog Post
```http
DELETE /api/blogs/:id
Authorization: Bearer <token>
```

## 🗃 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Blogs Table
```sql
CREATE TABLE blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    tags VARCHAR(500),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    author_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users (id) ON DELETE CASCADE
);
```

## 🧪 Sample API Requests

### Using cURL

#### Register a new user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "password123"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane@example.com",
    "password": "password123"
  }'
```

#### Create a blog post:
```bash
curl -X POST http://localhost:5000/api/blogs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Getting Started with React",
    "content": "React is a powerful JavaScript library for building user interfaces...",
    "tags": "react, javascript, frontend",
    "status": "published"
  }'
```

#### Get all published blogs:
```bash
curl http://localhost:5000/api/blogs
```

## 🚀 Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in your environment
2. Use a strong, unique `JWT_SECRET`
3. Configure your database path (`DB_PATH`)
4. Set up proper CORS origins
5. Use a process manager like PM2

### Frontend Deployment
1. Build the React app: `npm run build`
2. Serve the built files using a web server
3. Set `REACT_APP_API_URL` to your backend URL

## 📁 Project Structure

```
blogspace/
├── backend/
│   ├── controllers/         # Request handlers
│   ├── database/           # Database connection and schema
│   ├── middleware/         # Authentication & validation
│   ├── models/            # Data models
│   ├── routes/            # API routes
│   ├── .env               # Environment variables
│   ├── package.json       # Backend dependencies
│   └── server.js          # Main server file
├── frontend/
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── context/       # React context providers
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service functions
│   │   ├── App.js         # Main App component
│   │   └── index.js       # React entry point
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## 🎯 Usage Guide

### For Users
1. **Register**: Create an account with your email and password
2. **Login**: Sign in to access your dashboard
3. **Write**: Create new blog posts using the editor
4. **Manage**: Save as drafts or publish immediately
5. **Edit**: Update your existing posts anytime
6. **Browse**: Read published posts from all users

### For Developers
1. **Authentication**: JWT tokens are stored in localStorage
2. **State Management**: React Context API manages auth state
3. **API Integration**: Axios interceptors handle authentication
4. **Validation**: Both client and server-side validation
5. **Error Handling**: Comprehensive error handling throughout

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Server-side validation using express-validator
- **SQL Injection Protection**: Parameterized queries
- **XSS Protection**: Helmet security headers
- **CORS Configuration**: Controlled cross-origin requests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**Backend won't start:**
- Check if port 5000 is available
- Verify Node.js version (v16+)
- Check environment variables

**Frontend can't connect to backend:**
- Ensure backend is running on port 5000
- Check proxy configuration in package.json
- Verify CORS settings

**Database errors:**
- Check write permissions in the backend directory
- Verify SQLite3 is properly installed

### Getting Help

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure both backend and frontend servers are running
4. Check the network tab in browser dev tools for API errors

## 🎉 Acknowledgments

Built with modern web technologies and best practices for a production-ready blogging platform.
