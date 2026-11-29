# Study — Technical Learning Platform (MVP)

Study is a full-stack technical learning platform built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB. It helps students learn programming and computer science concepts through structured explanations, code examples, real-world applications, and per-user progress tracking.

---

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS 4, React Router 7, Axios
- **Backend:** Node.js (ES Modules), Express 4, Mongoose 8
- **Database:** MongoDB
- **Auth & Security:** JWT (`jsonwebtoken`), `bcrypt`, `express-rate-limit`, `cors`

---

## Project Structure

```text
study/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Navbar, ProtectedRoute, ConceptCard, CodeBlock, LoadingSpinner
│   │   ├── context/         # AuthContext
│   │   ├── hooks/           # useAuth
│   │   ├── layouts/         # MainLayout, AdminLayout
│   │   ├── pages/           # Login, Register, Dashboard, Explore, ConceptDetail, Admin*
│   │   ├── services/        # Axios instance with JWT interceptors
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
└── server/                  # Express + Mongoose backend
    ├── src/
    │   ├── config/          # MongoDB connection
    │   ├── controllers/     # Auth, Concept, Progress, Admin controllers
    │   ├── middleware/      # authenticate, requireAdmin, errorHandler
    │   ├── models/          # User, Concept, Progress schemas
    │   ├── routes/          # Express routers
    │   ├── seeds/           # Database seed script (10 concepts + admin/student users)
    │   ├── app.js
    │   └── server.js
    ├── .env.example
    └── package.json
```

---

## Setup & Running Locally

### Prerequisites

- Node.js v18+ (tested with v22)
- MongoDB running locally on `127.0.0.1:27017`

### 1. Configure Environment Variables

**Server (`server/.env`):**
```bash
cp server/.env.example server/.env
```
Default values:
```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/study
JWT_SECRET=replace_with_a_long_random_secret_key
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

**Client (`client/.env`):**
```bash
cp client/.env.example client/.env
```
Default value:
```env
VITE_API_URL=http://localhost:5001/api
```

### 2. Install Dependencies

```bash
cd server && npm install
cd ../client && npm install
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

This clears existing data and seeds:
- **Admin:** `admin@study.com` / `admin123`
- **Student:** `student@study.com` / `student123`
- **10 Concepts:** REST API, Middleware, HTTP, JWT - JSON Web Tokens, TCP, DNS, SQL Indexing, Promises, Process vs Thread, Git

### 4. Start the Application

In one terminal (backend):
```bash
cd server
npm run dev
```

In another terminal (frontend):
```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Documentation

All responses follow a consistent JSON envelope:
- **Success:** `{ "success": true, "data": { ... } }`
- **Error:** `{ "success": false, "message": "Error description" }`

### Auth (`/api/auth`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public (rate-limited) | Register a new student account |
| POST | `/api/auth/login` | Public (rate-limited) | Authenticate and receive JWT |
| GET | `/api/auth/me` | Authenticated | Get currently logged-in user |

### Concepts (`/api/concepts`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/api/concepts` | Public | List concepts (supports `?search=` and `?category=`) |
| GET | `/api/concepts/categories` | Public | List distinct concept categories |
| GET | `/api/concepts/:slug` | Public | Get full concept details by slug |

### Progress (`/api/progress`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/api/progress/me` | Authenticated | List completed concepts for current user |
| POST | `/api/progress/:conceptId` | Authenticated | Mark concept as completed (`409` if already completed) |
| DELETE | `/api/progress/:conceptId` | Authenticated | Unmark concept as completed |

### Admin (`/api/admin`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/api/admin/concepts` | Admin | List all concepts with full fields |
| POST | `/api/admin/concepts` | Admin | Create a new concept |
| PUT | `/api/admin/concepts/:id` | Admin | Update an existing concept |
| DELETE | `/api/admin/concepts/:id` | Admin | Delete a concept and its associated progress records |

---

## Testing

### Backend API Verification
With MongoDB and the server running (`cd server && npm start`):
- Test registration, login, invalid credentials (`401`), duplicate email (`409`), and validation (`400`)
- Test protected routes (`/api/auth/me`, `/api/progress/me`) without token (`401`)
- Test student role attempting `/api/admin/concepts` (`403`)
- Test concept search (`?search=REST`), category filtering (`?category=Networking`), and slug lookup
- Test marking/unmarking progress, duplicate prevention (`409`), and per-user isolation
- Test admin concept creation, update, and deletion

### Frontend Build Verification
```bash
cd client && npm run build
```
