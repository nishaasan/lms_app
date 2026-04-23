# LMS - Learning Management System (MERN Stack)

A full-stack Learning Management System built with MongoDB, Express, React, and Node.js.

## Project Structure

```
LearningManagementSystem/
├── frontend/         # React + Vite + Tailwind CSS
└── backend/          # Node.js + Express + MongoDB
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- A MongoDB Atlas account (free at mongodb.com)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Open `.env` and replace `MONGO_URI` with your actual MongoDB Atlas connection string:

```
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

Start the backend:

```bash
npm run dev
```

The backend will run at **http://localhost:5000**

---

### 2. Frontend Setup

Open a **new terminal** tab:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at **http://localhost:5173**

---

## ✅ Verify It Works

1. Visit **http://localhost:5000** — you should see the API JSON response
2. Visit **http://localhost:5173** — the Home page should show a green ✅ "Backend Status" message
3. Check your terminal — you should see `MongoDB Connected: ...`

---

## 🛠 Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React 18, Vite, Tailwind CSS |
| Routing   | React Router DOM v6     |
| HTTP      | Axios                   |
| Backend   | Node.js, Express        |
| Database  | MongoDB Atlas + Mongoose |
