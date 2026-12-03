# Pulseworks Frontend – User Management

React + Vite frontend for a user management app.

## Run
```
cd pulseworks-frontend
npm install
npm run dev
```

## Backend API expected (http://localhost:5000/api/users)
- GET    /api/users        -> array of users
- POST   /api/users        -> body: { fullName, email, age, role }
- DELETE /api/users/:id

Users may use `_id` (MongoDB) or `id`. Enable CORS on the backend
(`app.use(require("cors")())`) so the Vite dev server (port 5173) can call it.
