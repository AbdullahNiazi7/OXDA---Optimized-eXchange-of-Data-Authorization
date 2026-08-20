# Optimized Exchange of Data and Authorization

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v18-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-47A248.svg)](https://www.mongodb.com/)

A secure authentication system featuring OTP-based email verification for signup and login. Built with modern web technologies to ensure data protection and seamless user experience.

## 🎯 Project Overview

**Optimized Exchange of Data and Authorization** provides a complete authentication flow with:
- **Landing Page** - Project introduction and call-to-action
- **Signup Page** - Email registration with OTP verification
- **Login Page** - Secure login with OTP confirmation
- **Backend** - Node.js/Express middleware handling OTP generation and validation
- **Database** - MongoDB for user persistence and session management

## ✨ Features

- 🔐 **OTP Email Verification** - Real-time one-time password sent to user email
- 🎨 **Responsive UI** - Figma-designed interface converted to production-ready frontend
- 🛡️ **Secure Password Handling** - Bcrypt hashing and JWT tokenization
- ⚡ **Fast Authentication** - Optimized middleware for minimal latency
- 📱 **Mobile-First Design** - Works perfectly on all devices
- 🗄️ **MongoDB Integration** - Schema-based user management with TTL for OTPs


## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Email service account (Gmail/SendGrid)

### Installation


# Install dependencies
npm install

# Create .env file
cp .env.example .env


# Database
MONGODB_URI=mongodb://localhost:27017/authdb
# or MongoDB Atlas connection string

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
OTP_EXPIRY_MINUTES=5


# Start MongoDB (if local)
mongod

# Development server
npm run dev

# Production build
npm run build
npm start



# 📁 Project Structure


- ├── client/                 # Frontend (HTML/CSS/JS)
- │   ├── assets/
- │   ├── pages/
- │   │   ├── landing.html
- │   │   ├── signup.html
- │   │   └── login.html
- │   └── style.css
- ├── server/                 # Backend (Node.js/Express)
- │   ├── controllers/
- │   │   ├── authController.js
- │   │   └── otpController.js
- │   ├── middleware/
- │   │   ├── authMiddleware.js
- │   │   └── validation.js
- │   ├── models/
- │   │   └── User.js
- │   ├── routes/
- │   │   └── authRoutes.js
- │   └── server.js
- ├── .env.example
- ├── package.json
- └── README.md

