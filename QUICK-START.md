# Quick Start Guide - WXPN Sponsorship Page

Get your new sponsorship page up and running in 5 steps.

---

## ⚡️ 5-Minute Demo

Want to see it right now?

1. Open Finder and navigate to: `/Users/ack2/wxpn-sponsorship/`
2. Double-click `index.html`
3. The page will open in your default browser

That's it! You're now viewing the new sponsorship page locally.

---

## 🎯 Priority: What to Do First

### Step 1: Review the Design (5 minutes)
- Open `index.html` in your browser
- Scroll through all sections
- Test the contact form (it won't actually send yet)
- Try it on your phone (use your computer's IP address + port if using a local server)

### Step 2: Update Critical Data (30 minutes)
Open `index.html` in a text editor and update these essential items:

#### A. Weekly Listener Count
Find line ~30:
```html
<div class="stat-number">XX,XXX</div>
```
Replace `XX,XXX` with your actual number (e.g., `75,000`)

#### B. Geographic Markets
Find line ~260 and verify the three markets are accurate:
- Greater Philadelphia/South Jersey
- Central Pennsylvania
- Northern NJ/Lehigh Valley

#### C. Contact Information
Find line ~450 and verify:
- Name: Chris Kirchner
- Phone: 610-613-6232
- Email: CKir@XPN.org

### Step 3: Add Real Testimonial (15 minutes)
Find line ~380 and replace the placeholder with a real sponsor quote:

```html
<blockquote class="testimonial-quote">
    <p>"[Actual quote from a real sponsor about their experience]"</p>
    <cite>
        <strong>[Sponsor Name]</strong>
        <span>[Title], [Company Name]</span>
    </cite>
</blockquote>
```

**Don't have one yet?** Remove this section entirely for now and add it later.

### Step 4: Configure Form (20 minutes)
Choose the easiest option for your setup:

#### Option A: Use Formspree (Recommended - No coding required)
1. Go to https://formspree.io
2. Sign up for free account
3. Create a new form
4. Copy your form endpoint (looks like: `https://formspree.io/f/xyzabc123`)
5. Edit `index.html` line ~400:
```html
<form id="sponsorship-form" action="https://formspree.io/f/YOUR-FORM-ID" method="POST">
```
6. Change line ~11 in `script.js`:
```javascript
// Comment out this line:
// e.preventDefault();

// Form will now submit to Formspree
```

Done! Your form will now send to your email.

#### Option B: Contact Your IT Team
Send them:
- The files in `/Users/ack2/wxpn-sponsorship/`
- This message: "Please set up the form to POST to our CRM or email system"
- Have them edit `script.js` around line 40

### Step 5: Test Everything (15 minutes)
- [ ] Click every link
- [ ] Submit the form (use a test email)
- [ ] Check form submission arrived
- [ ] Test on your phone
- [ ] Try smooth scrolling (click nav links)
- [ ] Verify all text is readable

**Total time: ~90 minutes to have a working page**

---

## 🚀 Going Live Checklist

### Before Launch (1-2 hours)
1. **Update all data**
   - [ ] All statistics are accurate and sourced
   - [ ] Contact info is correct
   - [ ] Programs and events are up-to-date

2. **Add WXPN branding**
   - [ ] Add WXPN logo (save as `images/wxpn-logo.png`)
   - [ ] Update line ~480 in `index.html`:
   ```html
   <div class="footer-logo">
       <img src="images/wxpn-logo.png" alt="WXPN" width="150">
       <p>Vinyl at Heart</p>
   </div>
   ```

3. **Create media kit**
   - [ ] Create PDF with audience data, rates, options
   - [ ] Save as `wxpn-media-kit.pdf`
   - [ ] Test the download link

4. **Set up analytics**
   - [ ] Add Google Analytics tracking code to `<head>`
   - [ ] Test with Google Tag Assistant

### Launch Day (30 minutes)
1. **Upload files** to your web server
   - Upload to: `/public_html/sponsor/` (or your path)
   - All files: `index.html`, `styles.css`, `script.js`, any images

2. **Test live site**
   - Visit: `https://xpn.org/sponsor/`
   - Test form submission
   - Check on mobile

3. **Update navigation**
   - Change "Business Support" to "Sponsor WXPN" in main menu
   - Link to new page: `/sponsor/`

4. **Set up redirect**
   - Redirect `/business-support/` → `/sponsor/`
   - Ask IT or add to `.htaccess`:
   ```apache
   Redirect 301 /business-support/ /sponsor/
   ```

### Post-Launch (1 hour)
1. **Announce internally**
   - Email staff about new page
   - Brief sales team
   - Update sales materials

2. **Announce externally**
   - Post on social media
   - Include in next newsletter
   - Mention on-air

3. **Monitor**
   - Check analytics daily for first week
   - Review form submissions
   - Fix any bugs or issues

---

## 🆘 Common Issues & Quick Fixes

### Form Not Working
**Problem:** Form submits but nothing happens

**Quick Fix:**
1. Check browser console (F12) for errors
2. Make sure you've configured Formspree or backend
3. Test with a different email address
4. Check spam folder

### Page Looks Broken
**Problem:** Styling doesn't look right

**Quick Fix:**
1. Make sure `styles.css` is in the same folder as `index.html`
2. Clear browser cache (Cmd+Shift+R on Mac, Ctrl+Shift+R on PC)
3. Check the file path to CSS is correct in the `<head>`

### Animations Not Working
**Problem:** Smooth scrolling or animations aren't happening

**Quick Fix:**
1. Make sure `script.js` is in the same folder
2. Check browser console for JavaScript errors
3. Try in a different browser

### Mobile Issues
**Problem:** Page doesn't look good on phone

**Quick Fix:**
1. The page is responsive by default
2. Clear mobile browser cache
3. Make sure you don't have conflicting CSS from main site

---

## 📱 Testing on Different Devices

### Quick Test on Your Phone
1. Make sure your computer and phone are on same WiFi
2. Find your computer's IP address:
   - Mac: System Preferences → Network
   - Windows: Run `ipconfig`
3. Start a local server:
   ```bash
   cd /Users/ack2/wxpn-sponsorship/
   python -m http.server 8000
   ```
4. On your phone, visit: `http://YOUR-IP-ADDRESS:8000`

### Browser Testing
- **Chrome:** Should work perfectly
- **Safari:** Should work perfectly
- **Firefox:** Should work perfectly
- **Edge:** Should work perfectly
- **IE11:** Basic functionality (some styling may differ)

---

## 💡 Pro Tips

### Easy Editing
- Use **VS Code** (free) for the best editing experience
- Install the "Live Server" extension to see changes in real-time
- Use "Prettier" extension for automatic code formatting

### Quick Updates
Most common updates and where to make them:

| What to Update | File | Approximate Line |
|----------------|------|------------------|
| Contact info | index.html | 450-470 |
| Statistics | index.html | 30-50, 175-250 |
| Testimonial | index.html | 375-395 |
| Event names | index.html | 320-375 |
| Form endpoint | script.js | 35-60 |
| Brand colors | styles.css | 10-20 |

### Version Control
Consider using Git to track changes:
```bash
cd /Users/ack2/wxpn-sponsorship/
git init
git add .
git commit -m "Initial WXPN sponsorship page"
```

This lets you easily revert if something breaks.

---

## 📚 Need More Help?

### Documentation
- **README.md** - Complete implementation guide
- **CUSTOMIZATION-CHECKLIST.md** - Detailed checklist of everything to customize
- **WHATS-NEW.md** - See all changes from old page
- **This file** - Quick start guide

### File Structure
```
wxpn-sponsorship/
├── index.html                    # Main page
├── styles.css                    # All styling
├── script.js                     # Interactive features
├── README.md                     # Full documentation
├── CUSTOMIZATION-CHECKLIST.md    # What to customize
├── WHATS-NEW.md                  # Changes from old page
└── QUICK-START.md                # This file
```

### Getting Unstuck
1. Check browser console (F12) for errors
2. Review the documentation files
3. Contact your web development team
4. For content questions: Chris Kirchner (CKir@XPN.org)

---

## 🎉 You're Ready!

Follow the 5-step priority guide above, and you'll have a professional sponsorship page running in about 90 minutes.

**Next Steps:**
1. ✅ Review the page locally
2. ⬜ Update critical data (30 min)
3. ⬜ Configure form (20 min)
4. ⬜ Add branding (30 min)
5. ⬜ Test everything (15 min)
6. ⬜ Launch! (30 min)

**Total estimated time to launch: ~2-3 hours**

---

**Questions?** Start with the README.md for detailed instructions.

**Ready to launch?** Use the CUSTOMIZATION-CHECKLIST.md to make sure you didn't miss anything.

**Want to see what changed?** Read WHATS-NEW.md for a complete comparison.

---

Good luck with your new sponsorship page! 🎵📻
