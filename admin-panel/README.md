# RozgaarPao Admin Panel

Complete admin panel for managing the RozgaarPao labor staffing platform.

## Features

- 📊 **Dashboard** - Statistics overview and quick actions
- 👷 **Worker Management** - Approve/reject workers, view all workers with filters
- 💼 **Jobs Management** - View and manage all job postings
- 📋 **Requests Management** - Track client worker requests
- 👥 **User Management** - View all platform users by role
- 🔐 **Secure Authentication** - JWT-based admin authentication

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Custom CSS with admin theme
- **API**: REST API integration with backend

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   Create `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Access admin panel at `http://localhost:3001`

## Default Admin Login

To create an admin user, use the backend API:

```bash
POST /api/auth/register
{
  "name": "Admin User",
  "phone": "+911234567890",
  "password": "admin123",
  "role": "admin"
}
```

Then login at `/login` with those credentials.

## Pages

- `/` - Dashboard
- `/login` - Admin login
- `/workers` - All workers list
- `/workers/pending` - Pending worker approvals
- `/jobs` - All jobs
- `/requests` - Worker requests from clients
- `/users` - All platform users

## API Integration

All API calls go through `src/lib/api.ts`. The API client automatically includes JWT token from localStorage in Authorization headers.

## Authentication Flow

1. Admin logs in at `/login`
2. Backend validates credentials and role
3. JWT token stored in localStorage
4. All protected routes check for valid admin token
5. Redirect to login if unauthorized

## Building for Production

```bash
npm run build
npm start
```

The admin panel runs on port 3001 by default.
