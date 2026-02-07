# RozgaarPao Backend API

REST API for RozgaarPao Labor Staffing Platform built with Node.js, Express, MongoDB, and TypeScript.

## 🚀 Features

- **Authentication**: JWT + OTP-based auth
- **User Roles**: Admin, Client, Worker
- **Worker Management**: Registration, approval, profiles
- **Job Posting**: Create, search, apply for jobs
- **Worker Requests**: Business can request workers
- **Admin Panel**: Dashboard, approvals, management

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts          # MongoDB connection
│   ├── models/
│   │   ├── User.ts              # User model (all roles)
│   │   ├── Worker.ts            # Worker profiles
│   │   ├── Job.ts               # Job postings
│   │   └── WorkerRequest.ts     # Client worker requests
│   ├── routes/
│   │   ├── auth.routes.ts       # Authentication routes
│   │   ├── worker.routes.ts     # Worker CRUD
│   │   ├── job.routes.ts        # Job CRUD
│   │   ├── client.routes.ts     # Client requests
│   │   └── admin.routes.ts      # Admin operations
│   ├── middleware/
│   │   └── auth.middleware.ts   # JWT & role verification
│   ├── utils/
│   │   ├── jwt.ts               # Token generation
│   │   └── otp.service.ts       # OTP service (mock)
│   └── server.ts                # Express app
├── .env                          # Environment variables
├── package.json
└── tsconfig.json
```

## 🛠️ Installation

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env

# Update .env with your config (MongoDB URI, etc.)

# Run in development
npm run dev

# Build for production
npm run build

# Run production
npm start
```

## 🌐 Environment Variables

See `.env.example` for all variables. Key ones:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rozgaarpao
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000
```

## 📡 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/send-otp` | Send OTP to phone | Public |
| POST | `/verify-otp` | Verify OTP & login/register | Public |
| POST | `/register` | Register with email/password | Public |
| POST | `/login` | Login with credentials | Public |
| GET | `/me` | Get current user | Private |

### Workers (`/api/workers`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register worker profile | Private (Worker) |
| GET | `/` | Get all workers (filtered) | Public |
| GET | `/:id` | Get worker by ID | Public |
| GET | `/me/profile` | Get my profile | Private (Worker) |
| PUT | `/me/profile` | Update my profile | Private (Worker) |
| DELETE | `/:id` | Delete worker | Private (Admin) |

### Jobs (`/api/jobs`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/` | Create job posting | Private (Client/Admin) |
| GET | `/` | Get all jobs (filtered) | Public |
| GET | `/:id` | Get job by ID | Public |
| POST | `/:id/apply` | Apply for job | Private (Worker) |
| PUT | `/:id` | Update job | Private (Owner/Admin) |
| DELETE | `/:id` | Delete job | Private (Owner/Admin) |

### Clients (`/api/clients`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/worker-request` | Submit worker request | Public |
| GET | `/my-requests` | Get my requests | Private (Client) |
| GET | `/requests/:id` | Get request by ID | Private (Client/Admin) |

### Admin (`/api/admin`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/dashboard` | Get stats | Private (Admin) |
| GET | `/workers/pending` | Get pending workers | Private (Admin) |
| PUT | `/workers/:id/approve` | Approve worker | Private (Admin) |
| PUT | `/workers/:id/reject` | Reject worker | Private (Admin) |
| GET | `/requests` | Get all requests | Private (Admin) |
| PUT | `/requests/:id/assign` | Assign workers | Private (Admin) |
| GET | `/users` | Get all users | Private (Admin) |

## 🔐 Authentication

### OTP-based Login (Recommended for Workers)

```javascript
// 1. Send OTP
POST /api/auth/send-otp
{
  "phone": "+91XXXXXXXXXX"
}

// 2. Verify OTP
POST /api/auth/verify-otp
{
  "phone": "+91XXXXXXXXXX",
  "otp": "123456",
  "name": "John Doe",  // Required for new users
  "role": "worker"     // Optional, defaults to 'worker'
}

// Returns: { token, user }
```

### Traditional Login

```javascript
POST /api/auth/login
{
  "phone": "+91XXXXXXXXXX",
  "password": "yourpassword"
}
```

### Using Token

Include in header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📝 Usage Examples

### Register Worker

```javascript
POST /api/workers/register
Authorization: Bearer TOKEN
{
  "fullName": "राज कुमार",
  "phone": "+91XXXXXXXXXX",
  "age": 28,
  "gender": "male",
  "location": {
    "city": "Delhi",
    "state": "Delhi"
  },
  "category": "construction",
  "skills": ["Mason | राजमिस्त्री", "Helper | सहायक"],
  "experience": "3-5",
  "education": "secondary",
  "expectedSalary": "₹700/day"
}
```

### Create Job

```javascript
POST /api/jobs
Authorization: Bearer TOKEN (Client/Admin)
{
  "title": "Construction Helper",
  "titleHindi": "निर्माण सहायक",
  "company": "ABC Builders",
  "location": {
    "city": "Mumbai",
    "state": "Maharashtra"
  },
  "category": "construction",
  "skillsRequired": ["Helper"],
  "skillLevel": "unskilled",
  "salary": {
    "min": 500,
    "max": 700,
    "period": "daily"
  },
  "workersNeeded": 10,
  "duration": "monthly",
  "description": "Need helpers for construction project"
}
```

### Worker Request (Client)

```javascript
POST /api/clients/worker-request
{
  "companyName": "XYZ Construction",
  "contactPerson": "Rahul Sharma",
  "phone": "+91XXXXXXXXXX",
  "location": "Delhi",
  "workerType": "construction",
  "skillLevel": "skilled",
  "quantity": 5,
  "duration": "monthly",
  "startDate": "2026-03-01"
}
```

## 🗃️ Database Models

### User
- Basic auth info
- Roles: admin, client, worker
- Verified status

### Worker
- Complete profile
- Skills, experience, location
- Approval status (pending/approved/rejected)
- Rating & job count

### Job
- Job details
- Requirements
- Applicants & selected workers
- Status (open/filled/closed)

### WorkerRequest
- Client request for workers
- Requirements & quantity
- Assigned workers
- Status tracking

## 🔧 Development

```bash
# Run with nodemon (auto-reload)
npm run dev

# Compile TypeScript
npm run build

# Run compiled code
npm start
```

## 🚀 Deployment

1. **Build**: `npm run build`
2. **Deploy** to Railway/Render/DigitalOcean
3. **Set environment variables**
4. **Connect MongoDB Atlas**
5. **Start**: `npm start`

## 🔌 Connecting Frontend

Update frontend API calls to:
```
http://localhost:5000/api/...
```

Or in production:
```
https://your-backend-domain.com/api/...
```

Enable CORS for your frontend domain in `.env`:
```
FRONTEND_URL=https://your-frontend-domain.com
```

## 📱 OTP Service Integration

Currently using mock OTP for development. To integrate real SMS:

1. Sign up for MSG91 or Twilio
2. Get API key
3. Update `src/utils/otp.service.ts`:

```typescript
// Replace sendOTP function
export const sendOTP = async (phone: string) => {
  const otp = generateOTP();
  
  // MSG91 integration
  await axios.post('https://api.msg91.com/api/v5/otp', {
    authkey: process.env.SMS_API_KEY,
    mobile: phone,
    otp: otp
  });
  
  return { success: true };
};
```

## 🛡️ Security

- Passwords hashed with bcrypt
- JWT tokens with expiry
- Role-based access control
- Input validation
- CORS protection

## 📊 Admin Features

- View dashboard statistics
- Approve/reject worker registrations
- Manage all jobs and requests
- Assign workers to requests
- View all users

## 🤝 Support

- API Docs: http://localhost:5000/
- Health Check: http://localhost:5000/api/health

---

© 2026 RozgaarPao Backend API
