# TechMate
College students find classmates to swap skills with and learn from each other for free.

## Features
- Register and log in (JWT, bcrypt)
- Profile with skills to teach and learn
- Search students by skill and college
- Send, cancel, accept and reject swap requests; emails appear only after acceptance

## Tech and architecture
React (Vite) client → Express REST API → MongoDB (Mongoose).
Server layers: routes, validators, controllers, services, models, middleware.

## Setup (Windows PowerShell)
Needs Node.js 20+ and MongoDB (local or Atlas).

    cd server
    npm install
    copy .env.example .env    # then set JWT_SECRET
    npm run dev

In a second terminal:

    cd client
    npm install
    copy .env.example .env
    npm run dev

Open http://localhost:5173

## Tests
`npm test` in `server`. The API test erases the database in MONGO_URI_TEST.

## Manual test checklist
- [ ] Register with a short password or repeated email: error shown
- [ ] Log in with a wrong password: error shown
- [ ] Call /api/users without a token: 401
- [ ] Send the same pending request twice: rejected
- [ ] Only the receiver can accept; only the sender can cancel
- [ ] Email hidden until accepted

## Screenshots
_Add after running the app._

## Known limitations
No chat, ratings, notifications, password reset, email verification, pagination (50 results) or rate limiting. The token is kept in localStorage, so an XSS bug could expose it.

## AI development experience
_Describe what you actually did, including every AI tool used._
