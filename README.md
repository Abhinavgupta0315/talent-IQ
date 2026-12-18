# Talent IQ — Video Calling Technical Interview Platform

A full-stack real-time technical interview and collaborative coding platform built with the MERN stack, Clerk authentication, Stream Video & Chat SDKs, Monaco Editor, and Judge0 code execution.

**Live Demo:** [https://talent-iq-8n5qo.sevalla.app](https://talent-iq-8n5qo.sevalla.app)

---

## Features

- **1-on-1 Live Video Interviews:** Real-time video/audio calling with camera/mic controls, screen sharing, and call recording powered by Stream Video SDK.
- **Real-Time Session Chat:** Built-in live messaging sidebar inside each interview room powered by Stream Chat.
- **VS Code-Powered Editor:** Integrated Monaco Editor supporting JavaScript, Python, and Java with syntax highlighting.
- **Live Code Execution:** Isolated code execution via Judge0 CE with automated test-case verification and confetti feedback on passing all tests.
- **Practice Problems Mode:** Curated DSA problems list with difficulty badges, examples, and constraints.
- **Interactive Dashboard:** Create new interview sessions, view active live rooms (with 2-participant room locking), and track completed past sessions.
- **Authentication & User Sync:** Secure authentication with Clerk and automated user syncing to MongoDB & Stream via Inngest background jobs.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, DaisyUI, TanStack Query, React Router, Axios, Monaco Editor
- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **Auth & Background Jobs:** Clerk, Inngest
- **Video & Chat:** Stream Video React SDK, Stream Chat
- **Code Execution:** Judge0 CE API
- **Deployment:** Sevalla

---

## Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/Abhinavgupta0315/talent-IQ.git
cd talent-IQ
```

### 2. Setup Backend
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=3000
DB_URL=your_mongodb_connection_string
NODE_ENV=development
CLIENT_URL=http://localhost:5173
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret
INNGEST_EVENT_KEY=your_inngest_event_key
INNGEST_SIGNING_KEY=your_inngest_signing_key
```
Start the backend:
```bash
npm run dev
```

### 3. Setup Frontend
Open a new terminal:
```bash
cd frontend
npm install
```
Create a `.env` file inside `frontend/`:
```env
VITE_API_URL=http://localhost:3000/api
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_STREAM_API_KEY=your_stream_api_key
```
Start the frontend:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.