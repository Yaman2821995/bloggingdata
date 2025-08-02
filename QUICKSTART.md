# Quick Start Guide

Get your BlogSpace application running in 5 minutes!

## Prerequisites
- Node.js (v16+)
- npm

## 🚀 Quick Setup

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Start Backend Server
```bash
npm run dev
```
Backend will run on http://localhost:5000

### 3. Install Frontend Dependencies (New Terminal)
```bash
cd frontend
npm install
```

### 4. Start Frontend Server
```bash
npm start
```
Frontend will run on http://localhost:3000

## 🎉 You're Ready!

- Visit http://localhost:3000 to see the application
- Register a new account to start blogging
- Or use sample data (see below)

## 📊 Sample Data (Optional)

To add sample users and blog posts:

```bash
cd backend
npm run seed
```

**Sample Login Credentials:**
- john@example.com / password123
- jane@example.com / password123  
- alice@example.com / password123

## 🔧 Troubleshooting

**Port conflicts?**
- Backend: Change PORT in `backend/.env`
- Frontend: Change in `frontend/package.json` proxy

**Dependencies issues?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

That's it! Your full-stack blog is ready to use. 🎉