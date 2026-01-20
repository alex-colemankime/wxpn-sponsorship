# WXPN Sponsorship Page - Customization Checklist

Use this checklist to ensure you've customized all necessary elements before launch.

## 📊 Data & Statistics

### Audience Numbers (Priority: HIGH)
- [ ] Update weekly listener count
- [ ] Add monthly web traffic
- [ ] Insert streaming session data
- [ ] Add podcast download numbers (if applicable)
- [ ] Update email newsletter subscriber count
- [ ] Verify all demographic percentages are current (25-64 age, income, education, homeowners)
- [ ] Confirm index numbers against market data

**Files to edit:** `index.html` (lines ~30-50, ~175-250)

---

## 🎨 Branding & Design

### Logo & Images (Priority: HIGH)
- [ ] Add WXPN logo to hero section
- [ ] Add WXPN logo to footer
- [ ] Add coverage map image
- [ ] Add event photos (XPoNential Festival, Free at Noon)
- [ ] Add sponsor logos (if displaying current sponsors)
- [ ] Optimize all images for web (compressed, proper formats)

**Create folder:** `images/`

### Colors (Priority: MEDIUM)
Current brand colors in CSS:
- Primary Red: `#d62828`
- Secondary Blue: `#003049`
- Accent Orange: `#f77f00`

- [ ] Verify these match WXPN brand guidelines
- [ ] Update if needed in `styles.css` CSS variables (lines 1-20)

**File to edit:** `styles.css` (`:root` section)

---

## ✍️ Content Updates

### Contact Information (Priority: HIGH)
- [ ] Verify Chris Kirchner's phone: 610-613-6232
- [ ] Verify Chris Kirchner's email: CKir@XPN.org
- [ ] Update title if needed
- [ ] Add any additional contact team members

**File to edit:** `index.html` (lines ~450-470)

### Testimonials (Priority: MEDIUM)
- [ ] Replace placeholder testimonial with real sponsor quote
- [ ] Get permission to use sponsor name and company
- [ ] Add 2-3 testimonials if available
- [ ] Include sponsor's name, title, and company

**File to edit:** `index.html` (lines ~375-395)

### Program Names (Priority: MEDIUM)
- [ ] Verify "World Cafe" is still the flagship program
- [ ] Confirm "Free at Noon" concert series name
- [ ] Update "XPoNential Music Festival" details
- [ ] Verify "Musicians On Call 5k" event name
- [ ] Check "NON-COMMvention" conference details
- [ ] Add any new signature programs or events

**File to edit:** `index.html` (opportunity cards section, lines ~320-375)

### Geographic Markets (Priority: MEDIUM)
Current markets listed:
- Greater Philadelphia/South Jersey/Wilmington/Baltimore
- Central Pennsylvania (Harrisburg, Lancaster, York)
- Northern NJ/Lehigh Valley

- [ ] Verify coverage areas are accurate
- [ ] Update market descriptions if needed
- [ ] Add coverage map with actual signal reach

**File to edit:** `index.html` (lines ~260-285)

---

## 🔧 Technical Configuration

### Form Submission (Priority: HIGH)
Choose your form handling method:

**Option A: Email Service**
- [ ] Set up Formspree account
- [ ] Get form endpoint URL
- [ ] Update form action attribute
- [ ] Test form submissions

**Option B: Custom Backend**
- [ ] Set up API endpoint
- [ ] Update `script.js` with API URL
- [ ] Add error handling
- [ ] Set up email notifications
- [ ] Test form submissions

**Option C: WordPress/CMS Integration**
- [ ] Install contact form plugin
- [ ] Configure form fields to match
- [ ] Set up email routing
- [ ] Test form submissions

**File to edit:** `script.js` (lines ~35-60)

### Analytics (Priority: HIGH)
- [ ] Create Google Analytics property (or use existing)
- [ ] Add GA tracking code to `<head>`
- [ ] Set up event tracking for:
  - Form submissions
  - CTA button clicks
  - Media kit downloads
  - Section scrolling
- [ ] Set up conversion goals
- [ ] Test tracking with Google Tag Assistant

**File to edit:** `index.html` (`<head>` section)

### SEO Optimization (Priority: MEDIUM)
- [ ] Add meta description
- [ ] Add meta keywords
- [ ] Add Open Graph tags for social sharing
- [ ] Add Twitter Card tags
- [ ] Create and submit sitemap.xml
- [ ] Set up 301 redirect from old Business Support page
- [ ] Update internal links across xpn.org

**File to edit:** `index.html` (`<head>` section)

---

## 📄 Supporting Documents

### Media Kit PDF (Priority: HIGH)
Create a professional PDF that includes:

- [ ] WXPN overview and mission statement
- [ ] Detailed audience demographics with sources
- [ ] Coverage map (print-quality)
- [ ] All sponsorship options and descriptions
- [ ] Sample sponsorship message scripts
- [ ] Sponsorship rate card (if applicable)
- [ ] Event calendar with major opportunities
- [ ] Case studies or testimonials
- [ ] Technical specifications (ad sizes, file formats)
- [ ] Contact information
- [ ] FCC underwriting guidelines summary

**Save as:** `wxpn-media-kit.pdf`
**Link location:** Line ~465 in `index.html`

### Sponsorship Guidelines PDF (Priority: MEDIUM)
- [ ] Create FCC underwriting guidelines document
- [ ] Include do's and don'ts for messaging
- [ ] Add example sponsor messages
- [ ] List prohibited content
- [ ] Explain digital vs. on-air rules

**Save as:** `sponsorship-guidelines.pdf`

### Digital Ad Specifications (Priority: LOW)
- [ ] Document web banner sizes
- [ ] List file format requirements
- [ ] Specify max file sizes
- [ ] Include email newsletter specs
- [ ] Add streaming audio requirements

**Save as:** `digital-ad-specs.pdf`

---

## 🌐 Deployment

### Pre-Launch Testing (Priority: HIGH)
- [ ] Test on Chrome
- [ ] Test on Firefox
- [ ] Test on Safari
- [ ] Test on Edge
- [ ] Test on mobile iOS (iPhone)
- [ ] Test on mobile Android
- [ ] Test on tablet (iPad)
- [ ] Verify all links work
- [ ] Test form submission
- [ ] Check responsive design at various breakpoints
- [ ] Test with screen reader (accessibility)
- [ ] Run Lighthouse audit (Performance, Accessibility, SEO)
- [ ] Validate HTML (https://validator.w3.org/)
- [ ] Validate CSS

### Domain & Hosting (Priority: HIGH)
Choose your deployment method:

**Option A: Subdirectory on xpn.org**
- [ ] Upload files to `/sponsor/` directory
- [ ] Update .htaccess if needed
- [ ] Set up SSL certificate (should be automatic)
- [ ] Test at https://xpn.org/sponsor/

**Option B: Subdomain**
- [ ] Set up sponsor.xpn.org subdomain
- [ ] Point DNS records
- [ ] Configure SSL certificate
- [ ] Upload files
- [ ] Test at https://sponsor.xpn.org

**Option C: Page Builder/CMS Integration**
- [ ] Create new page in WordPress/CMS
- [ ] Copy HTML content
- [ ] Enqueue CSS and JS files
- [ ] Test in preview mode
- [ ] Publish when ready

### Post-Launch (Priority: MEDIUM)
- [ ] Update main WXPN navigation menu
- [ ] Change "Business Support" to "Sponsor WXPN"
- [ ] Set up 301 redirect: `/business-support/` → `/sponsor/`
- [ ] Update any internal links across site
- [ ] Update footer links
- [ ] Announce new page in newsletter
- [ ] Share on social media
- [ ] Inform sales team of new page
- [ ] Add to email signatures
- [ ] Update business cards if applicable

---

## 📢 Marketing & Promotion

### Internal Communication (Priority: MEDIUM)
- [ ] Email announcement to all WXPN staff
- [ ] Brief on-air talent about new page
- [ ] Train sales team on new features
- [ ] Create FAQ for staff answering sponsor questions
- [ ] Add to sales presentation materials

### External Promotion (Priority: MEDIUM)
- [ ] Announce in member newsletter
- [ ] Create social media posts
- [ ] On-air mentions during pledge drives
- [ ] Update printed materials with new URL
- [ ] Email existing sponsors about new resources
- [ ] Reach out to prospective sponsors

---

## 🎯 Success Metrics

### Define KPIs (Priority: MEDIUM)
Track these metrics after launch:

- [ ] Page views
- [ ] Average time on page
- [ ] Form submission rate
- [ ] Media kit downloads
- [ ] Bounce rate
- [ ] Traffic sources
- [ ] Device breakdown (mobile vs. desktop)
- [ ] Most viewed sections (scroll depth)

Set up monthly reporting to measure:
- [ ] New sponsorship inquiries from page
- [ ] Conversion rate (inquiries to closed deals)
- [ ] Revenue attributed to new page

---

## 📋 Launch Day Checklist

### Final Steps (Priority: HIGH)
- [ ] Back up current Business Support page
- [ ] Upload all files to production server
- [ ] Test all functionality on live site
- [ ] Verify form submissions are being received
- [ ] Check analytics tracking is working
- [ ] Test on multiple devices
- [ ] Check page load speed (should be <3 seconds)
- [ ] Submit to Google Search Console
- [ ] Share with team for final review
- [ ] Get approval from leadership
- [ ] Go live!
- [ ] Monitor for any errors in first 24 hours

---

## 🆘 Troubleshooting

Common issues and solutions:

### Form Not Submitting
- Check browser console for JavaScript errors
- Verify form endpoint is correct
- Test with different email addresses
- Check spam folder for notifications

### Styling Issues
- Clear browser cache
- Check CSS file is loading (view source)
- Verify no conflicting styles from main site CSS
- Test in incognito/private mode

### Performance Issues
- Compress images further
- Enable GZIP compression on server
- Minify CSS and JavaScript
- Use browser caching

### Analytics Not Tracking
- Check GA tracking ID is correct
- Verify script is in `<head>` not `<body>`
- Test with Google Tag Assistant
- Check for ad blockers

---

## 📞 Support Contacts

- **Web Development:** [Your web team contact]
- **Content Questions:** Chris Kirchner (CKir@XPN.org)
- **Design Feedback:** [Your design team contact]
- **Technical Issues:** [Your IT contact]

---

**Last Updated:** January 2026
**Version:** 1.0
