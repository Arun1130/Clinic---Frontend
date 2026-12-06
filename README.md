# Clinic

A React + Vite + Tailwind CSS + Redux Toolkit (RTK Query) web application for patient authentication, slot booking, and public admin slot management.

## Tech Stack

- **React** + **Vite**
- **Tailwind CSS** (`@tailwindcss/vite`)
- **Redux Toolkit** & **RTK Query**
- **React Router DOM**
- **Lucide React**

## Project Structure

```text
clinic/
├── .env
├── vite.config.js
└── src/
    ├── app/
    │   └── store.js
    ├── features/
    │   ├── api/
    │   │   └── apiSlice.js
    │   ├── auth/
    │   │   ├── authApi.js
    │   │   └── authSlice.js
    │   └── slots/
    │       └── slotsApi.js
    ├── components/
    │   ├── Layout.jsx
    │   └── ProtectedRoute.jsx
    ├── pages/
    │   ├── Admin.jsx
    │   ├── AvailableSlots.jsx
    │   ├── BookedSlots.jsx
    │   ├── Login.jsx
    │   └── Signup.jsx
    ├── App.jsx
    ├── index.css
    └── main.jsx


Environment Setup
Create a .env file in the project root:

VITE_API_BASE_URL=http://localhost:5000/api


Installation & Running

npm install
npm run dev

user - http://localhost:5173/login
admin - http://localhost:5173/admin
