# 🍔 Food Reels - Social Food Discovery Platform

> A modern, full-stack web application that revolutionizes food discovery through engaging video content. Built with the MERN stack, this platform combines the viral appeal of TikTok-style vertical video feeds with food content creation and social engagement features.

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-4+-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Key Achievements](#key-achievements)
- [Technical Architecture](#technical-architecture)
- [Core Features](#core-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Database Design](#database-design)
- [Frontend Architecture](#frontend-architecture)
- [Security Implementation](#security-implementation)
- [Performance Optimizations](#performance-optimizations)
- [Future Roadmap](#future-roadmap)

---

## 🎯 Project Overview

**Food Reels** is a sophisticated social media platform designed specifically for food content creators and enthusiasts. The application implements a dual-user system where **Food Partners** (restaurants, chefs, home cooks) can showcase their culinary creations through short-form video content, while **Regular Users** can discover, engage with, and save their favorite food videos.

### What Makes This Project Stand Out

- **Modern UX Pattern**: Implemented TikTok-style vertical video scrolling with native scroll-snap and intersection observer for optimal performance
- **Dual Authentication System**: Separate authentication flows for users and food partners with role-based access control
- **Real-time Engagement**: Instant like/save functionality with optimistic UI updates and atomic database operations
- **Cloud Storage Integration**: Seamless video upload to ImageKit CDN with unique UUID naming for scalability
- **Responsive Design System**: Mobile-first approach with CSS custom properties enabling system-aware dark/light themes
- **Reusable Component Architecture**: Built modular, prop-driven components for maintainability and scalability

---

## 🏆 Key Achievements

### Technical Implementation

✅ **Full-Stack MERN Application** - Designed and developed complete end-to-end application architecture  
✅ **RESTful API Design** - Created 11+ well-structured API endpoints with proper HTTP methods and status codes  
✅ **Authentication & Authorization** - Implemented JWT-based authentication with HTTP-only cookies and middleware protection  
✅ **File Upload System** - Built robust video upload functionality with drag-and-drop, validation, and cloud storage integration  
✅ **Database Modeling** - Designed normalized MongoDB schema with proper relationships and indexing strategies  
✅ **State Management** - Implemented efficient React state management without external libraries  
✅ **Performance Optimization** - Utilized IntersectionObserver API for lazy loading and smart video autoplay  
✅ **Responsive UI/UX** - Created mobile-first, accessible interfaces with ARIA labels and semantic HTML  
✅ **Theme System** - Developed dynamic theming using CSS custom properties with system preference detection  
✅ **Code Organization** - Structured codebase following MVC pattern with clear separation of concerns  

### User Experience

✅ **Smooth Video Transitions** - Implemented scroll-snap for buttery-smooth vertical video navigation  
✅ **Auto-play Optimization** - Videos intelligently play/pause based on viewport visibility (60% threshold)  
✅ **Optimistic UI Updates** - Instant feedback on user interactions before server confirmation  
✅ **Error Handling** - Comprehensive error handling with user-friendly messages  
✅ **Loading States** - Proper loading indicators during async operations  

---

## 🏗 Technical Architecture

### System Design

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                          │
├─────────────────────────────────────────────────────────────────┤
│  Components Layer                                               │
│  ├── ReelFeed (Reusable vertical video component)             │
│  ├── BottomNav (Navigation with active state)                 │
│  └── Page Components (Home, Saved, CreateFood, Profile)       │
├─────────────────────────────────────────────────────────────────┤
│  Routing Layer (React Router v6)                               │
│  ├── Public Routes (Auth pages)                               │
│  ├── Protected User Routes                                    │
│  └── Protected Food Partner Routes                            │
├─────────────────────────────────────────────────────────────────┤
│  API Client (Axios with credentials)                           │
└─────────────────────────────────────────────────────────────────┘
                              ↕ HTTP/HTTPS
┌─────────────────────────────────────────────────────────────────┐
│                      SERVER (Express.js)                        │
├─────────────────────────────────────────────────────────────────┤
│  Middleware Layer                                              │
│  ├── CORS (Cross-origin configuration)                        │
│  ├── Cookie Parser                                            │
│  ├── JSON Parser                                              │
│  ├── Multer (File upload handling)                            │
│  └── Auth Middleware (JWT verification)                       │
├─────────────────────────────────────────────────────────────────┤
│  Routes Layer                                                  │
│  ├── /api/auth/* (Authentication endpoints)                   │
│  ├── /api/food/* (Food video CRUD & interactions)            │
│  └── /api/food-partner/* (Partner profile endpoints)         │
├─────────────────────────────────────────────────────────────────┤
│  Controllers Layer                                             │
│  ├── Auth Controller (Registration, Login, Logout)           │
│  ├── Food Controller (CRUD, Like, Save operations)           │
│  └── Food Partner Controller (Profile retrieval)             │
├─────────────────────────────────────────────────────────────────┤
│  Models Layer (Mongoose Schemas)                              │
│  ├── User Model                                               │
│  ├── Food Partner Model                                       │
│  ├── Food Model                                               │
│  ├── Like Model (User-Food relationship)                     │
│  └── Save Model (User-Food bookmarks)                        │
└─────────────────────────────────────────────────────────────────┘
                              ↕ MongoDB Driver
┌─────────────────────────────────────────────────────────────────┐
│                     DATABASE (MongoDB)                          │
│  Collections: users, foodpartners, foods, likes, saves         │
└─────────────────────────────────────────────────────────────────┘
                              ↕ REST API
┌─────────────────────────────────────────────────────────────────┐
│                   CLOUD STORAGE (ImageKit)                      │
│  Video Files with CDN delivery                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Design Patterns Used

- **MVC Architecture** - Clear separation between Models, Views (React), and Controllers
- **Repository Pattern** - Mongoose models act as data access layer
- **Middleware Pattern** - Authentication, error handling, and request processing
- **Observer Pattern** - IntersectionObserver for video autoplay detection
- **Component Composition** - Reusable ReelFeed component with prop-driven behavior
- **Singleton Pattern** - Single database connection instance

---

## ✨ Core Features

### 1. Dual Authentication System

**Implementation Highlights:**
- Separate registration/login flows for Users and Food Partners
- JWT token generation with secure payload (user ID only)
- HTTP-only cookies preventing XSS attacks
- Bcrypt password hashing with 10 salt rounds
- Role-based middleware protecting endpoints
- Duplicate email prevention with unique constraints

**Technical Details:**
```javascript
// JWT stored in HTTP-only cookie
res.cookie("token", token, { 
  httpOnly: true, 
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict'
})
```

### 2. TikTok-Style Video Feed

**Implementation Highlights:**
- CSS `scroll-snap-type: y mandatory` for smooth snapping
- IntersectionObserver API with 60% threshold for autoplay trigger
- Videos pause automatically when scrolled out of view
- Full-screen video layout (100dvh) with object-fit cover
- Gradient overlays for text readability
- Floating action buttons (like, save, comments)
- iOS safe-area support

**Technical Details:**
```javascript
// Smart autoplay based on viewport visibility
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
      entry.target.play()
    } else {
      entry.target.pause()
    }
  })
}, { threshold: [0, 0.6, 1] })
```

### 3. Video Upload System

**Implementation Highlights:**
- Drag-and-drop file upload interface
- File type validation (video/* only)
- Client-side preview before upload
- Multer memory storage for efficient processing
- UUID-based unique filenames
- ImageKit CDN integration for global delivery
- File size display in MB
- Remove/change file functionality

**Technical Details:**
```javascript
// Multipart form data handling
const upload = multer({ storage: multer.memoryStorage() })
router.post('/', authMiddleware, upload.single("video"), createFood)

// Cloud upload with unique naming
const result = await imagekit.upload({
  file: fileBuffer,
  fileName: uuid()
})
```

### 4. Like/Save System

**Implementation Highlights:**
- Toggle functionality (like/unlike, save/unsave)
- Atomic counter updates using MongoDB `$inc` operator
- Duplicate prevention with compound queries
- Optimistic UI updates for instant feedback
- Separate collections for likes and saves (scalability)
- Real-time count display
- User-specific tracking

**Technical Details:**
```javascript
// Atomic counter increment/decrement
await foodModel.findByIdAndUpdate(foodId, {
  $inc: { likeCount: isLiked ? -1 : 1 }
})

// Prevent duplicate likes
const existingLike = await likeModel.findOne({
  user: userId,
  food: foodId
})
```

### 5. Food Partner Profiles

**Implementation Highlights:**
- Public profile pages with business information
- Grid layout displaying all partner's videos
- Statistics display (total meals, customers served)
- Responsive avatar with fallback
- Video thumbnail grid with hover effects
- Direct linking from video feed
- Populated food items using Mongoose populate

### 6. Saved Videos Collection

**Implementation Highlights:**
- Dedicated page for user's saved content
- Population of full food details from references
- Unsave functionality directly from saved feed
- Empty state handling
- Same ReelFeed component reused for consistency

### 7. Theme System

**Implementation Highlights:**
- CSS custom properties for all theme values
- System preference detection via `prefers-color-scheme`
- Smooth transitions between theme changes
- Consistent color palette across entire app
- Separate light/dark color definitions
- Automatic theme switching without JS

**Technical Details:**
```css
/* Dynamic theming with CSS variables */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0f172a;
    --color-surface: #1e293b;
    --color-text: #f1f5f9;
  }
}
```

---

## 🛠 Technology Stack

### Backend Technologies

| Technology | Purpose | Version |
|------------|---------|---------|
| **Node.js** | Runtime environment | 18+ |
| **Express.js** | Web application framework | 4.x |
| **MongoDB** | NoSQL database | Latest |
| **Mongoose** | ODM for MongoDB | 7.x |
| **bcryptjs** | Password hashing | 2.x |
| **jsonwebtoken** | JWT authentication | 9.x |
| **Multer** | File upload handling | 1.x |
| **ImageKit** | Cloud video storage & CDN | Latest |
| **cookie-parser** | Cookie parsing middleware | 1.x |
| **CORS** | Cross-origin resource sharing | 2.x |
| **dotenv** | Environment variable management | 16.x |

### Frontend Technologies

| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI library | 18+ |
| **React Router DOM** | Client-side routing | 6.x |
| **Axios** | HTTP client | 1.x |
| **Vite** | Build tool & dev server | 4.x |
| **CSS3** | Styling with custom properties | - |
| **IntersectionObserver API** | Viewport detection | Native |

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Git** - Version control
- **npm** - Package management

---

## 📁 Project Structure

```
food-reels-platform/
│
├── src/                                    # Backend source code
│   ├── controllers/                        # Business logic handlers
│   │   ├── auth.controller.js             # Authentication operations
│   │   ├── food.controller.js             # Food CRUD & interactions
│   │   └── food-partner.controller.js     # Partner profile logic
│   │
│   ├── models/                             # Mongoose schemas
│   │   ├── user.Model.js                  # User schema
│   │   ├── foodpartner.model.js           # Food partner schema
│   │   ├── food.model.js                  # Food video schema
│   │   ├── likes.model.js                 # Like relationship schema
│   │   └── save.model.js                  # Save/bookmark schema
│   │
│   ├── routes/                             # API endpoint definitions
│   │   ├── auth.route.js                  # Auth routes
│   │   ├── food.routes.js                 # Food routes
│   │   └── food-partner.routes.js         # Partner routes
│   │
│   ├── middlewares/                        # Custom middleware
│   │   └── auth.middleware.js             # JWT verification middleware
│   │
│   ├── services/                           # External service integrations
│   │   └── storage.service.js             # ImageKit upload service
│   │
│   ├── db/                                 # Database configuration
│   │   └── db.js                          # MongoDB connection
│   │
│   └── app.js                              # Express app configuration
│
├── frontend/                               # React frontend
│   ├── src/
│   │   ├── components/                     # Reusable components
│   │   │   ├── BottomNav.jsx              # Bottom navigation bar
│   │   │   └── ReelFeed.jsx               # Vertical video feed component
│   │   │
│   │   ├── pages/                          # Page components
│   │   │   ├── auth/                       # Authentication pages
│   │   │   │   ├── ChooseRegister.jsx     # Registration type selector
│   │   │   │   ├── UserRegister.jsx       # User registration form
│   │   │   │   ├── UserLogin.jsx          # User login form
│   │   │   │   ├── FoodPartnerRegister.jsx # Partner registration form
│   │   │   │   └── FoodPartnerLogin.jsx   # Partner login form
│   │   │   │
│   │   │   ├── general/                    # General user pages
│   │   │   │   ├── Home.jsx               # Main feed page
│   │   │   │   └── Saved.jsx              # Saved videos page
│   │   │   │
│   │   │   └── food-partner/               # Food partner pages
│   │   │       ├── CreateFood.jsx         # Video upload page
│   │   │       └── Profile.jsx            # Partner profile page
│   │   │
│   │   ├── routes/                         # Routing configuration
│   │   │   └── AppRoutes.jsx              # Route definitions
│   │   │
│   │   ├── styles/                         # CSS modules
│   │   │   ├── theme.css                  # Theme variables & base styles
│   │   │   ├── auth-shared.css            # Authentication page styles
│   │   │   ├── bottom-nav.css             # Navigation styles
│   │   │   ├── create-food.css            # Upload page styles
│   │   │   ├── profile.css                # Profile page styles
│   │   │   └── reels.css                  # Video feed styles
│   │   │
│   │   ├── App.jsx                         # Root component
│   │   ├── App.css                         # Global styles
│   │   └── main.jsx                        # React entry point
│   │
│   ├── index.html                          # HTML template
│   ├── vite.config.js                      # Vite configuration
│   └── package.json                        # Frontend dependencies
│
├── server.js                               # Server entry point
├── .env                                    # Environment variables
├── .gitignore                              # Git ignore rules
├── package.json                            # Backend dependencies
└── README.md                               # Project documentation
```

---

## 🚀 Installation & Setup

### Prerequisites

Ensure you have the following installed:
- **Node.js** v18 or higher
- **MongoDB** (local installation or MongoDB Atlas account)
- **ImageKit Account** (for video storage)
- **Git** (for cloning)

### Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/food-reels-platform.git
cd food-reels-platform
```

### Step 2: Backend Setup

```bash
# Install backend dependencies
npm install

# Create .env file in root directory
touch .env
```

Add the following environment variables to `.env`:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/food-reels
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-reels

# JWT Secret (generate a random string)
JWT_SECRET=your_super_secure_random_string_here

# ImageKit Configuration
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_imagekit_id

# Server Configuration
PORT=3000
NODE_ENV=development
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install frontend dependencies
npm install
```

### Step 4: Run Application

**Terminal 1 - Backend Server:**
```bash
# From root directory
npm start
# Server runs on http://localhost:3000
```

**Terminal 2 - Frontend Development Server:**
```bash
# From frontend directory
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
```

### Step 5: Access Application

Open your browser and navigate to:
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:3000`

### Optional: MongoDB Connection

**For Local MongoDB:**
```bash
# Start MongoDB service
mongod --dbpath /path/to/data/directory
```

**For MongoDB Atlas:**
1. Create a cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Whitelist your IP address
3. Create database user
4. Get connection string and add to `.env`

### Optional: ImageKit Setup

1. Sign up at [ImageKit.io](https://imagekit.io)
2. Get your credentials from dashboard
3. Add to `.env` file

---

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Headers
```javascript
{
  "Cookie": "token=<JWT_TOKEN>"
}
```

---

### User Authentication Endpoints

#### 1. Register User
```http
POST /auth/user/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (201):
{
  "message": "User registered successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "fullName": "John Doe"
  }
}
```

#### 2. Login User
```http
POST /auth/user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "message": "User logged in successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "fullName": "John Doe"
  }
}
```

#### 3. Logout User
```http
GET /auth/user/logout

Response (200):
{
  "message": "User Logout successfully"
}
```

---

### Food Partner Authentication Endpoints

#### 4. Register Food Partner
```http
POST /auth/food-partner/register
Content-Type: application/json

{
  "name": "Tasty Bites Restaurant",
  "contactName": "Jane Smith",
  "phone": "+1234567890",
  "email": "tasty@bites.com",
  "password": "securePassword123",
  "address": "123 Food Street, Culinary City"
}

Response (201):
{
  "message": "Food partner registered successfully",
  "_id": "507f1f77bcf86cd799439012",
  "email": "tasty@bites.com",
  "name": "Tasty Bites Restaurant",
  "address": "123 Food Street, Culinary City",
  "contactName": "Jane Smith",
  "phone": "+1234567890"
}
```

#### 5. Login Food Partner
```http
POST /auth/food-partner/login
Content-Type: application/json

{
  "email": "tasty@bites.com",
  "password": "securePassword123"
}

Response (200):
{
  "message": "Food partner logged in successfully",
  "foodPartner": {
    "_id": "507f1f77bcf86cd799439012",
    "email": "tasty@bites.com",
    "name": "Tasty Bites Restaurant"
  }
}
```

#### 6. Logout Food Partner
```http
GET /auth/food-partner/logout

Response (200):
{
  "message": "FoodPartner logout successfully"
}
```

---

### Food Video Endpoints

#### 7. Create Food Video (Food Partner Only)
```http
POST /food/
Authorization: Required (Food Partner JWT)
Content-Type: multipart/form-data

FormData:
{
  "name": "Spicy Chicken Tikka",
  "description": "Authentic Indian tikka with aromatic spices",
  "video": <video_file>
}

Response (201):
{
  "message": "Food created successfully",
  "food": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Spicy Chicken Tikka",
    "description": "Authentic Indian tikka with aromatic spices",
    "video": "https://ik.imagekit.io/xyz/uuid.mp4",
    "foodPartner": "507f1f77bcf86cd799439012",
    "likeCount": 0,
    "saveCount": 0
  }
}
```

#### 8. Get All Food Videos (User Only)
```http
GET /food/
Authorization: Required (User JWT)

Response (200):
{
  "message": "Food items fetched successfully",
  "foodItems": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Spicy Chicken Tikka",
      "description": "Authentic Indian tikka with aromatic spices",
      "video": "https://ik.imagekit.io/xyz/uuid.mp4",
      "foodPartner": "507f1f77bcf86cd799439012",
      "likeCount": 42,
      "saveCount": 15
    },
    // ... more items
  ]
}
```

#### 9. Like/Unlike Food Video (User Only)
```http
POST /food/like
Authorization: Required (User JWT)
Content-Type: application/json

{
  "foodId": "507f1f77bcf86cd799439013"
}

Response (201) - When Liked:
{
  "message": "Food liked successfully",
  "like": {
    "_id": "507f1f77bcf86cd799439014",
    "user": "507f1f77bcf86cd799439011",
    "food": "507f1f77bcf86cd799439013",
    "createdAt": "2024-01-08T10:30:00.000Z"
  }
}

Response (200) - When Unliked:
{
  "message": "Food unliked successfully"
}
```

#### 10. Save/Unsave Food Video (User Only)
```http
POST /food/save
Authorization: Required (User JWT)
Content-Type: application/json

{
  "foodId": "507f1f77bcf86cd799439013"
}

Response (201) - When Saved:
{
  "message": "Food saved successfully",
  "save": {
    "_id": "507f1f77bcf86cd799439015",
    "user": "507f1f77bcf86cd799439011",
    "food": "507f1f77bcf86cd799439013",
    "createdAt": "2024-01-08T10:35:00.000Z"
  }
}

Response (200) - When Unsaved:
{
  "message": "Food unsaved successfully"
}
```

#### 11. Get Saved Food Videos (User Only)
```http
GET /food/save
Authorization: Required (User JWT)

Response (200):
{
  "message": "Saved foods retrieved successfully",
  "savedFoods": [
    {
      "_id": "507f1f77bcf86cd799439015",
      "user": "507f1f77bcf86cd799439011",
      "food": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Spicy Chicken Tikka",
        "description": "Authentic Indian tikka with aromatic spices",
        "video": "https://ik.imagekit.io/xyz/uuid.mp4",
        "foodPartner": "507f1f77bcf86cd799439012",
        "likeCount": 42,
        "saveCount": 15
      },
      "createdAt": "2024-01-08T10:35:00.000Z"
    }
  ]
}
```

---

### Food Partner Profile Endpoints

#### 12. Get Food Partner Profile (User Only)
```http
GET /food-partner/food-partner/:id
Authorization: Required (User JWT)

Response (200):
{
  "message": "Food partner retrieved successfully",
  "foodPartner": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Tasty Bites Restaurant",
    "contactName": "Jane Smith",
    "phone": "+1234567890",
    "email": "tasty@bites.com",
    "address": "123 Food Street, Culinary City",
    "foodItems": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Spicy Chicken Tikka",
        "video": "https://ik.imagekit.io/xyz/uuid.mp4",
        "likeCount": 42,
        "saveCount": 15
      },
      // ... more videos
    ]
  }
}
```

---

### Error Responses

All endpoints may return the following error responses:

```http
400 Bad Request:
{
  "message": "User Already Exists" | "Invalid email or password"
}

401 Unauthorized:
{
  "message": "Please login first" | "Invalid token"
}

404 Not Found:
{
  "message": "Food partner not found" | "No saved foods found"
}

500 Internal Server Error:
{
  "message": "Internal server error",
  "error": "Error details"
}
```

---

## 🗄 Database Design

### Schema Relationships

```
┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│    User      │         │     Food     │         │ FoodPartner  │
├──────────────┤         ├──────────────┤         ├──────────────┤
│ _id          │────┐    │ _id          │    ┌────│ _id          │
│ fullName     │    │    │ name         │    │    │ name         │
│ email        │    │    │ video        │    │    │ contactName  │
│ password     │    │    │ description  │    │    │ phone        │
│ createdAt    │    │    │ foodPartner  │────┘    │ email        │
│ updatedAt    │    │    │ likeCount    │         │ address      │
└──────────────┘    │    │ saveCount    │         │ password     │
                    │    └──────────────┘         └──────────────┘
                    │           │
                    │           │
                    │    ┌──────┴──────┐
                    │    │             │
              ┌─────┴────▼──┐    ┌─────▼──────┐
              │    Like     │    │    Save    │
              ├─────────────┤    ├────────────┤
              │ _id         │    │ _id        │
              │ user (ref)  │    │ user (ref) │
              │ food (ref)  │    │ food (ref) │
              │ createdAt   │    │ createdAt  │
              │ updatedAt   │    │ updatedAt  │
              └─────────────┘    └────────────┘
```

### Collections

#### 1. Users Collection
```javascript
{
  _id: ObjectId,
  fullName: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `email`: unique index for fast lookups
- `createdAt`: for sorting by registration date

#### 2. FoodPartners Collection
```javascript
{
  _id: ObjectId,
  name: String (required),              // Business name
  contactName: String (required),       // Contact person
  phone: String (required),
  address: String (required),
  email: String (required, unique),
  password: String (hashed, required)
}
```

**Indexes:**
- `email`: unique index for authentication
- `name