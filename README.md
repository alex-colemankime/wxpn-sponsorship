# WXPN Sponsorship Page

A clean, straightforward sponsorship page for WXPN based on best practices from NPR member stations.

## What's Here

- **index.html** - Simple, readable sponsorship page
- **styles.css** - Minimal, clean styling
- **script.js** - Basic form handling and smooth scrolling

## Design Philosophy

This page is intentionally simple and direct:
- No unnecessary graphics or animations
- Clear hierarchy and readable text
- Information presented plainly, not "marketed"
- Works on all devices without complexity

## Key Sections

1. **Intro** - Direct message about reaching your audience
2. **Quick Facts** - Four key statistics
3. **Who's Listening** - Audience demographics and behavior
4. **Sponsorship Opportunities** - On-air, digital, events (not over-complicated with cards)
5. **Why Public Radio** - Four simple reasons
6. **Common Questions** - FAQ addressing basics
7. **Contact** - Direct contact info + simple form

## What to Update

### Essential
- Replace "XX,XXX" with actual weekly listener count
- Verify Chris Kirchner's contact info (610-613-6232, CKir@XPN.org)
- Update any outdated program names or event details

### Form Submission
The form currently just logs to console and shows an alert. To make it work:

**Option 1 - Use Formspree (easiest)**
1. Sign up at https://formspree.io
2. Get your form endpoint
3. In index.html, line 184, change:
```html
<form id="contact-form" action="https://formspree.io/f/YOUR-ID" method="POST">
```
4. Remove or comment out `e.preventDefault()` in script.js line 3

**Option 2 - Your own backend**
Update the form handling in script.js to POST to your server.

## Deployment

Just upload these three files to your web server. No build process, no dependencies.

Recommended URL: `xpn.org/sponsor/`

## Colors

- Red: `#c00` - Links and accents
- Gray: `#f5f5f5` - Alternate section backgrounds
- Text: `#333` - Main text

Update these in styles.css if needed.

## Content Notes

The writing is straightforward, not marketing-speak:
- "Your customers are listening" not "synergize with our passionate community"
- "We'll work with you" not "customized solutions tailored to your unique needs"
- Specific numbers not vague claims

Keep this tone when updating content.

## No Over-Engineering

This deliberately avoids:
- Complex card layouts with icons and hover effects
- Gradient backgrounds and shadow effects
- Animated counters and scroll triggers
- Multiple column grids that break on mobile
- Heavy JavaScript frameworks

It's just HTML, CSS, and minimal JS. Easy to maintain and fast to load.
