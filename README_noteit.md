# NoteIt – Smart Note Taking App

A full-stack notes application built with **React.js**, **Node.js**, **Express.js**, **MongoDB**, **JWT**, and **Tailwind CSS**.

## ✨ Features

- 🔐 **JWT Authentication** — Register, login, logout with protected routes
- 📝 **Full CRUD** — Create, edit, delete personal notes
- 🔍 **Real-time Search** — Debounced search across title and content
- 📌 **Pin Notes** — Pin important notes to the top
- 🎨 **Color Coding** — 8 accent colors per note
- 🌙 **Dark Mode** — Glassmorphism dark UI

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 22.9.0
- **MongoDB** running locally on `mongodb://localhost:27017` OR a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

### Backend Setup

```bash
cd noteit-backend
# Edit .env and set your MONGO_URI if using Atlas
npm run dev      # starts on http://localhost:5000
```

### Frontend Setup

```bash
cd noteit-frontend
npm run dev      # starts on http://localhost:5173
```

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite 5, Tailwind CSS 3  |
| Backend   | Node.js, Express.js               |
| Database  | MongoDB + Mongoose                |
| Auth      | JWT (30-day tokens)               |
| Icons     | Lucide React                      |
| Toast     | React Hot Toast                   |

## 📁 Project Structure

```
noteit-backend/
├── models/           # User & Note Mongoose models
├── routes/           # auth.js & notes.js
├── middleware/       # JWT auth middleware
└── server.js

noteit-frontend/
└── src/
    ├── api/          # Axios client
    ├── context/      # AuthContext (JWT management)
    ├── components/   # NoteCard, NoteModal, ProtectedRoute
    └── pages/        # Dashboard, Login, Register
```

## ⚙️ Environment Variables

### Backend (`noteit-backend/.env`)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/noteit     # or Atlas URI
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### Frontend (`noteit-frontend/.env`)
```
VITE_API_URL=http://localhost:5000/api
```

## 🌐 Deployment

- **Frontend** → Deploy to [Vercel](https://vercel.com) — set `VITE_API_URL` to your backend URL
- **Backend** → Deploy to [Render](https://render.com) — set all env vars in the dashboard
- **Database** → Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier
