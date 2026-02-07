# RozgaarPao - Labor Staffing Platform

India's trusted platform connecting businesses with skilled and unskilled workers.

## 📁 Project Structure

```
RozgaarPao/
├── frontend/         # Main website (Next.js)
├── backend/          # API server (Express + MongoDB)
├── admin-panel/      # Admin dashboard (Next.js)
└── README.md
```

## 🚀 Quick Start

### Install Dependencies
```bash
# Install all dependencies
npm run install:all

# Or install individually
cd frontend && npm install
cd backend && npm install
cd admin-panel && npm install
```

### Run Development Servers
```bash
# Terminal 1 - Backend (Port 5000)
npm run dev:backend

# Terminal 2 - Frontend (Port 3000)
npm run dev:frontend

# Terminal 3 - Admin Panel (Port 3001)
npm run dev:admin
```

### Access Applications
- **Website**: http://localhost:3000
- **API**: http://localhost:5000
- **Admin**: http://localhost:3001

## 🌐 Deployment

### Frontend (Vercel)
1. Connect `frontend/` folder to Vercel
2. Set build command: `npm run build`
3. Set output directory: `.next`

### Backend (Railway/Render)
1. Connect `backend/` folder
2. Set start command: `npm start`
3. Add environment variables

### Admin Panel (Vercel)
1. Connect `admin-panel/` folder to Vercel
2. Same settings as frontend

## 📋 Environment Variables

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (`backend/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rozgaarpao
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Admin Panel (`admin-panel/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📄 License
MIT
