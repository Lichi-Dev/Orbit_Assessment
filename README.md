# Scholarship Matcher

Find scholarships that match what you're looking for. This app lets you search and filter through available opportunities, whether you need something specific or just want to browse.

## What's Included

You've got a separate frontend and backend, so you can run them independently or deploy them wherever you want.

```
Orbit/
├── backend/          # Express API with MongoDB
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── server.js
│   └── package.json
├── frontend/         # React app with Vite
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   └── utils/
│   ├── index.html
│   └── package.json
└── README.md
```

## Getting Started

### What You'll Need

- Node.js installed
- MongoDB (local or Atlas)
- A few minutes to set things up

### Backend Setup

Jump into the backend folder and get things running:

```bash
cd backend
npm install
```

Copy the env file and add your settings:

```bash
cp env.example .env
```

Open `.env` and add your MongoDB connection string and other settings. For local dev, it should look something like:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_super_secret_key_minimum_32_chars
JWT_EXPIRE=7d
```

Then start it up:

```bash
npm run dev
```

Want some sample data? Run:

```bash
npm run seed
```

The API will be running on `http://localhost:5000`

### Frontend Setup

Same idea, different folder:

```bash
cd frontend
npm install
```

Create your env file:

```bash
cp env.example .env
```

Add your backend URL in `.env`:

```
VITE_API_URL=http://localhost:5000
```

Start the dev server:

```bash
npm run dev
```

The frontend will be at `http://localhost:5173`

## Running the App

**Backend scripts:**

- `npm run dev` - Start with auto-reload
- `npm start` - Production mode
- `npm run seed` - Add sample scholarships

**Frontend scripts:**

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Check the production build

## Features

**What the backend does:**

- User auth with JWT
- Search scholarships by keywords
- Simple API endpoints
- CORS setup for frontend communication

**What the frontend does:**

- User login and registration
- Search with auto-complete feel
- Filter by GPA, location, type, and more
- Lottie loading animations
- Responsive design that works on phones
- Infinite scroll when you reach the bottom
- Clean UI with Tailwind

## API Endpoints

**Auth:**

- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Sign in
- `GET /api/auth/me` - Get current user (protected)

**Scholarships:**

- `GET /api/scholarships/search?q=query&page=1&limit=6` - Search scholarships

**Health:**

- `GET /api/health` - Check if server is up

That's it. Just search, no CRUD operations exposed.

## Tech Stack

**Backend:**

- Express
- MongoDB with Mongoose
- JWT for tokens
- bcrypt for passwords
- CORS enabled

**Frontend:**

- React 18
- Vite (fast dev server)
- Tailwind CSS (styling)
- React Router (navigation)
- Context API (state)
- Lottie (animations)

## How It Works

1. Sign up or log in to create an account
2. Search for scholarships using keywords
3. Use filters to narrow down results
4. Scroll down to load more automatically

The search looks through title, organization name, and description fields. Filters work on the frontend to give you instant results.
