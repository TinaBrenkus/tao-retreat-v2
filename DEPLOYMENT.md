# The Tao Life Lodge - Deployment Guide

## Production Deployment Strategy

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Access to domain registrar
- SSL certificate
- Google Analytics account
- Google Search Console access

### 1. Environment Setup

Copy `.env.example` to `.env.production` and configure:

```bash
cp .env.example .env.production
```

Update these critical values:
- `NEXT_PUBLIC_SITE_URL=https://retreat.thetaolife.com`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
- `GOOGLE_SITE_VERIFICATION=your-verification-code`

### 2. Build for Production

```bash
# Install dependencies
npm install

# Run production build
npm run build

# Test production build locally
npm run start
```

### 3. Deployment Options

#### Option A: Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Configure environment variables
4. Set custom domain: retreat.thetaolife.com
5. Enable automatic deployments

#### Option B: Self-Hosted
1. Build the application
2. Upload to server
3. Configure nginx/Apache
4. Set up PM2 for process management
5. Configure SSL with Let's Encrypt

### 4. CDN Configuration

Configure CDN for optimal performance:
- Static assets: `/_next/static/*`
- Images: `/images/*`
- Cache duration: 1 year for static assets
- Enable Brotli compression

### 5. SSL & Security

Ensure HTTPS is properly configured:
- Force HTTPS redirect
- Enable HSTS header
- Configure CSP headers
- Set up SSL monitoring

### 6. Analytics Setup

#### Google Analytics 4
1. Create GA4 property
2. Add measurement ID to environment
3. Configure conversion events:
   - `booking_started`
   - `date_selected`
   - `booking_completed`
4. Set up goals for key actions

#### Google Search Console
1. Verify domain ownership
2. Submit sitemap: `/sitemap.xml`
3. Monitor Core Web Vitals
4. Check mobile usability

### 7. Performance Monitoring

Set up monitoring for:
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Uptime monitoring**: 99.9% availability target
- **Error tracking**: Sentry or similar
- **Performance budgets**: Total page size < 2MB

### 8. SEO Checklist

- [ ] Meta tags configured
- [ ] Schema.org markup active
- [ ] Sitemap submitted
- [ ] Robots.txt configured
- [ ] Canonical URLs set
- [ ] Open Graph tags working
- [ ] Twitter Cards configured

### 9. Testing Checklist

Before going live:
- [ ] All links working
- [ ] Forms submitting correctly
- [ ] Mobile responsive design
- [ ] Cross-browser compatibility
- [ ] Loading speed < 3 seconds
- [ ] Analytics tracking active
- [ ] SSL certificate valid

### 10. Launch Checklist

- [ ] DNS configured for retreat.thetaolife.com
- [ ] SSL certificate installed
- [ ] Environment variables set
- [ ] Analytics configured
- [ ] Search Console verified
- [ ] Monitoring active
- [ ] Backup system configured
- [ ] Error logging enabled

### 11. Post-Launch

First 48 hours:
- Monitor analytics for traffic
- Check for 404 errors
- Review Core Web Vitals
- Test booking flow
- Monitor server resources
- Check email notifications

### 12. Maintenance

Regular tasks:
- Weekly: Check analytics and conversions
- Monthly: Review Core Web Vitals
- Quarterly: Update dependencies
- Annually: SSL certificate renewal

## Support

For deployment assistance:
- Technical issues: Create GitHub issue
- Domain/DNS: Contact domain registrar
- Analytics: Check Google documentation

## Production Commands

```bash
# Build for production
npm run build

# Start production server
npm run start

# Analyze bundle size
ANALYZE=true npm run build

# Run lighthouse audit
npx lighthouse https://retreat.thetaolife.com --view

# Check for security vulnerabilities
npm audit

# Update dependencies
npm update
```

## Emergency Rollback

If issues occur after deployment:
1. Revert to previous deployment in Vercel
2. Or restore from backup if self-hosted
3. Check error logs for issues
4. Test locally before redeploying

---

*Last updated: August 2025*