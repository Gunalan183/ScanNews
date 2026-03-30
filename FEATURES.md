# ScanNews - Feature Documentation

## User Journey

### 1. QR Code Scan
- User scans QR code at tea shop
- Redirects to landing page with shop ID
- Shows welcome screen with plan options

### 2. Plan Selection
- **Daily Plan (₹10)**: Access today's news only
- **Weekly Plan (₹30)**: Access last 7 days + archive

### 3. Authentication
- Enter mobile number (10 digits)
- Receive OTP via SMS
- Enter 6-digit OTP
- Automatic verification

### 4. Payment
- Secure Razorpay checkout
- Multiple payment options:
  - UPI (Google Pay, PhonePe, Paytm)
  - Credit/Debit Cards
  - Net Banking
- Instant access after payment

### 5. News Access
- Browse latest news
- Filter by category
- Search articles
- Read full content
- Listen to audio version

## Key Features

### Content Protection
- Disabled text selection
- Disabled right-click
- Disabled copy/paste
- Session watermarking
- One device per session

### Parental Control (Safe Mode)
When enabled, blocks content tagged as:
- Sexual content
- Crime news
- Violence
- Other sensitive topics

### Audio Feature
- Text-to-speech conversion
- Language support:
  - English
  - Tamil
- Adjustable playback speed
- Play/pause controls

### Archive Access (Weekly Plan Only)
- View last 7 days news
- Filter by specific date
- Calendar view
- Full article access

### Dark Mode
- System preference detection
- Manual toggle
- Persistent preference
- Optimized for OLED screens

### Offline Support
- PWA caching
- Offline page
- Service worker
- Background sync

## Admin Features

### Article Management
- Create new articles
- Edit existing articles
- Delete articles
- Upload images
- Categorize content
- Tag sensitive content
- Add district tags

### User Management
- View all users
- Check subscription status
- Monitor expiry dates
- Track safe mode usage

### Analytics Dashboard
- Total revenue
- User count
- Article count
- Plan distribution
- Recent payments
- Revenue trends

### Content Moderation
- Review flagged content
- Update sensitivity tags
- Manage categories
- District-wise filtering

## Technical Features

### Security
- JWT-based authentication
- Session management
- Device binding
- Payment verification
- API protection
- XSS prevention
- CSRF protection

### Performance
- Image lazy loading
- Code splitting
- API caching
- CDN delivery
- Optimized bundles
- Fast page loads (<2s)

### Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop support
- Touch-friendly UI
- Large readable fonts

### Accessibility
- Elder-friendly design
- High contrast mode
- Large touch targets
- Clear navigation
- Screen reader support

## Future Enhancements

### Phase 2
- Push notifications
- Bookmark articles
- Share to WhatsApp
- Multiple language support
- Video news content

### Phase 3
- Personalized feed
- AI recommendations
- Comment system
- User ratings
- Social features

### Phase 4
- Subscription management
- Auto-renewal
- Family plans
- Referral program
- Loyalty rewards
