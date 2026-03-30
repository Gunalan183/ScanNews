# Deployment Guide - ScanNews PWA

## Pre-Deployment Checklist

### 1. Firebase Setup
- [ ] Create Firebase project
- [ ] Enable Phone Authentication
- [ ] Create Firestore database with rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null;
    }
    match /articles/{articleId} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.admin == true;
    }
    match /payments/{paymentId} {
      allow read, write: if request.auth != null;
    }
  }
}
```
- [ ] Enable Firebase Storage
- [ ] Download service account JSON

### 2. Razorpay Setup
- [ ] Create Razorpay account
- [ ] Get API Key ID and Secret
- [ ] Configure webhook URL: `https://yourdomain.com/api/payment/webhook`
- [ ] Test in test mode first

### 3. News API (Optional)
- [ ] Sign up at https://newsapi.org
- [ ] Get API key
- [ ] Note: Free tier has limitations

### 4. Environment Variables
Create `.env` file with all required variables from `.env.example`

### 5. Generate Admin Password
```bash
node scripts/setup-admin.js
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

4. Add environment variables in Vercel dashboard

5. Configure custom domain (optional)

### Option 2: Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login:
```bash
firebase login
```

3. Initialize:
```bash
firebase init hosting
```

4. Build:
```bash
npm run build
```

5. Deploy:
```bash
firebase deploy --only hosting
```

## Post-Deployment

### 1. Test Payment Flow
- Use Razorpay test cards
- Verify payment webhook
- Check session creation

### 2. Test Authentication
- Send OTP to test number
- Verify OTP flow
- Check session persistence

### 3. Test PWA Installation
- Open on mobile browser
- Click "Add to Home Screen"
- Test offline functionality

### 4. Configure QR Codes
Generate QR codes pointing to:
```
https://yourdomain.com/?qr=SHOP_ID_001
```

### 5. Monitor
- Set up Firebase Analytics
- Monitor Razorpay dashboard
- Check error logs

## Security Checklist

- [ ] Change default admin password
- [ ] Use strong JWT secret
- [ ] Enable HTTPS only
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable Firebase App Check
- [ ] Review Firestore security rules
- [ ] Test session expiry
- [ ] Verify payment signature validation

## Performance Optimization

- [ ] Enable CDN
- [ ] Configure image optimization
- [ ] Set up caching headers
- [ ] Minimize bundle size
- [ ] Test on slow 3G

## Maintenance

### Update News Content
1. Login to admin panel: `/admin`
2. Add/edit articles
3. Tag sensitive content
4. Upload images

### Monitor Users
- Check active subscriptions
- Track revenue
- Review analytics

### Backup
- Regular Firestore backups
- Export user data monthly
- Backup payment records

## Troubleshooting

### Payment Issues
- Check Razorpay webhook logs
- Verify signature generation
- Test with different payment methods

### Authentication Issues
- Verify Firebase phone auth is enabled
- Check OTP delivery
- Review Firebase quota limits

### Performance Issues
- Check bundle size: `npm run build`
- Analyze with Lighthouse
- Review API response times

## Support

For issues or questions:
- Check Firebase console logs
- Review Vercel deployment logs
- Monitor Razorpay dashboard
