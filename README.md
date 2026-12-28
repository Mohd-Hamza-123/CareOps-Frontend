# CareOps – Frontend

Frontend application for **CareOps**, a business operations platform built to simplify and manage business workflows.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- TanStack Query
- React Hook Form
- Zod

## Current Features

### Authentication
- User registration and login with email and password.
- Guest login through a shared demo account.
- Logout and session management using HTTP-only cookies.
- Protected routes and authentication state management.
- Form validation with Zod and React Hook Form.
- API error handling and loading states.

## Getting Started

### Prerequisites
- Node.js
- npm
- CareOps Backend

### Installation

```bash
git clone <FRONTEND_REPOSITORY_URL>
cd CareOps-Frontend
npm install
```

### Environment Variables

Create a `.env` file:

```env
API_URL=http://localhost:8000/api
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Backend

The Express.js backend is maintained in a separate repository.

**Backend Repository:** `https://github.com/Mohd-Hamza-123/CareOps-Backend.git`

---
