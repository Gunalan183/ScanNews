# ScanNews - Digital Newspaper Access via QR Code

A production-ready Progressive Web App (PWA) that enables users to scan QR codes from tea shops, pay a small fee, and access digital news securely.

## Features

### User Features
- 🔐 Mobile OTP authentication
- 💳 Razorpay payment integration (UPI, Cards, Net Banking)
- 📰 Latest news with multiple categories
- 🔍 Real-time search functionality
- 📅 7-day archive (weekly plan only)
- 🎧 Text-to-speech in English & Tamil
- 🛡️ Parental control (Safe Mode)
- 🌙 Dark mode support
- 📱 Installable PWA
- 🔒 Secure session management
- 🚫 Content protection (no copy/paste)

### Admin Features
- 📝 Add/edit/delete articles
- 🖼️ Image upload
- 🏷️ Content categorization
- ⚠️ Sensitive content tagging
- 👥 User management
- 📊 Analytics dashboard
- 💰 Revenue tracking

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth (OTP)
- **Payment**: Razorpay
- **Storage**: Firebase Storage
- **Hosting**: Vercel / Firebase Hosting

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Required credentials:
- Firebase project credentials
- Razorpay API keys
- News API key (optional)
- JWT secret
- Admin credentials

### 3. Firebase Setup
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication → Phone provider
3. Create Firestore database
4. Enable Storage
5. Download service account key for Admin SDK

### 4. Razorpay Setup
1. Sign up at https://razorpay.com
2. Get API Key ID and Secret from Dashboard
3. Configure webhook for payment verification

### 5. Generate Admin Password Hash
```bash
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('your_password', 10));"
```

### 6. Run Development Server
```bash
npm run dev
```

### 7. Build for Production
```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Firebase Hosting
```bash
npm run build
firebase deploy
```

## Security Features

- JWT-based session management
- One session per device
- Content watermarking
- Disabled text selection and right-click
- API authentication
- Payment signature verification
- Secure headers via middleware

## Payment Plans

- **₹10** - Today's News (1 day access)
- **₹30** - Last 7 Days News (7 days access + archive)

## Admin Access

Navigate to `/admin` and login with configured credentials.

Default (change in production):
- Email: admin@scannews.com
- Password: Set via ADMIN_PASSWORD_HASH

## API Endpoints

### Public
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/verify` - Verify payment

### Authenticated
- `GET /api/news` - Fetch today's news
- `GET /api/news/[id]` - Fetch single article
- `GET /api/news/archive` - Fetch 7-day archive
- `PUT /api/user/settings` - Update user settings

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/verify` - Verify admin token
- `GET /api/admin/articles` - List articles
- `POST /api/admin/articles` - Create article
- `PUT /api/admin/articles/[id]` - Update article
- `DELETE /api/admin/articles/[id]` - Delete article
- `GET /api/admin/users` - List users
- `GET /api/admin/analytics` - Get analytics

## Performance Optimizations

- Image lazy loading
- API response caching
- CDN delivery via Vercel
- Optimized bundle size
- Service worker caching

## Browser Support

- Chrome/Edge 90+
- Safari 14+
- Firefox 88+
- Mobile browsers (iOS Safari, Chrome Android)

## License

Proprietary - All rights reserved
