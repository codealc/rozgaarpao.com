# RozgaarPao - Labor Staffing Platform

> भारत का भरोसेमंद Labor Staffing Platform  
> India's Trusted Labor Staffing Platform

एक comprehensive bilingual (Hindi/English) labor staffing platform जो businesses को skilled workers से connect करता है।

## 🎯 Features

### For Businesses
- 🔍 Worker Search & Hiring
- 📋 Verified Worker Directory  
- ⚡ Quick Deployment (24-48 hours)
- 💼 Staffing Solutions (Construction, Factory, Warehouse)

### For Workers
- 💼 Job Listings
- 📝 Easy Registration
- 📱 Direct Job Alerts
- 💰 Fair Payment Options

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
RozgaarPao/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Homepage with split hero
│   │   ├── find-workers/      # Worker hiring page
│   │   ├── find-work/         # Job listings page
│   │   ├── worker-registration/ # Worker registration
│   │   ├── about/             # About page
│   │   ├── contact/           # Contact page
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles & design system
│   └── components/
│       ├── Navbar.tsx         # Navigation header
│       └── Footer.tsx         # Footer component
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎨 Design System

The application uses a professional design system with:

- **Colors**: Primary Blue (#0052a3), Secondary Green (#28a745)
- **Typography**: Inter (English), Noto Sans Devanagari (Hindi)
- **Components**: Cards, Buttons, Forms, Badges
- **Utilities**: Grid, Flex, Spacing, Animations

All defined in `src/app/globals.css`

## 📱 Pages

### 1. Homepage (`/`)
- Split hero section (Businesses | Workers)
- Service overview cards
- How it works section
- Why choose us
- CTA section

### 2. Find Workers (`/find-workers`)
- Worker request form
- Category selection
- Location-based hiring
- Quick contact options

### 3. Find Work (`/find-work`)
- Job listings with filters
- Search by category, location, salary
- Job application flow
- Worker registration CTA

### 4. Worker Registration (`/worker-registration`)
- Comprehensive registration form
- Skill selection (multiple)
- Personal & work information
- Bilingual interface

### 5. About Us (`/about`)
- Company mission & vision
- Our story
- Why choose us
- Statistics

### 6. Contact (`/contact`)
- Contact form
- Phone numbers & WhatsApp
- Branch locations
- Email addresses

## 🌐 Bilingual Support

All pages support both **Hindi** and **English**:
- Navigation labels
- Form fields
- Button text
- Error messages
- Success messages

Hindi text uses the `hindi-text` class or `lang="hi"` attribute.

## 📞 Contact Integration

The platform includes:
- **Phone**: Direct tel: links
- **WhatsApp**: wa.me integration
- **Email**: mailto: links

Update contact details in components and pages by replacing placeholders.

## 🔧 Environment Variables

Create a `.env.local` file for backend API integration:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OTP_SERVICE_KEY=your_otp_service_key
```

## 🎯 Next Steps

### To Complete the Platform:
1. **Backend Development** - Node.js + Express + MongoDB
2. **Authentication** - JWT + OTP verification
3. **Admin Panel** - Worker/job management
4. **Payment Integration** - Razorpay/Paytm
5. **SMS Service** - MSG91 for OTP
6. **Email Service** - SendGrid/AWS SES
7. **Mobile App** - React Native (optional)

## 🚀 Deployment

### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Full Stack Deployment
- **Frontend**: Vercel (free tier)
- **Backend**: Railway/Render/DigitalOcean
- **Database**: MongoDB Atlas (free 512MB)

## 💰 Cost Estimate

### Development
- Design & UI/UX: ₹15,000 - ₹25,000
- Frontend: ₹30,000 - ₹50,000
- Backend: ₹25,000 - ₹40,000
- Admin Panel: ₹20,000 - ₹35,000
- **Total**: ₹1,00,000 - ₹2,65,000

### Monthly Operations
- Domain: ₹100-1000/year
- Hosting: ₹500-2000/month
- Database: ₹0-1500/month
- SMS/OTP: ₹150-500/month
- **Total**: ₹800-8000/month

## 📄 License

© 2026 RozgaarPao. All rights reserved.

## 🤝 Support

- Email: info@rozgaarpao.com
- Phone: +91-XXX-XXX-XXXX
- WhatsApp: +91-XXX-XXX-XXXX

---

Made with ❤️ in India | भारत में प्यार से बनाया गया
