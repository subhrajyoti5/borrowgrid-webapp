# BorrowGrid - Quick Start Guide

## 1. Install Dependencies

```bash
# Landing page (runs on http://localhost:3000)
cd landingpage
npm install

# Webapp (runs on http://app.borrowgrid.subhr.in)
cd webapp
npm install
```

## 2. Run Development Servers

```bash
# Terminal 1: Landing page
cd landingpage
npm run dev
# Available at http://localhost:3000

# Terminal 2: Webapp
cd webapp
npm run dev
# Available at http://app.borrowgrid.subhr.in
```

## 3. Build for Production

```bash
npm run build
npm start
```

## 4. What's Working Now

- ✅ Responsive homepage with hero section
- ✅ Desktop navigation (search, categories, list item, messages, profile)
- ✅ Mobile-responsive hamburger menu
- ✅ Category preview grid
- ✅ Footer with links
- ✅ All placeholder pages for upcoming features

## 5. Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 6. File Customization

### Change Logo/Branding

Edit `src/components/layout/Navigation.js` and `src/components/layout/Footer.js`

### Modify Homepage Content

Edit `src/app/page.js` and `src/components/marketplace/Hero.js`

### Adjust Design Tokens

Edit `tailwind.config.js` for colors, spacing, border radius, etc.

### Update Typography

Edit `src/app/globals.css` for font sizes, weights, line heights

## 7. Next Features (Phase 2)

Marketplace discovery:
- Search functionality
- Category browsing
- Listing cards
- Listing detail pages
- Filtering & sorting

## 8. Troubleshooting

### Port Already in Use

```bash
# Change port
npm run dev -- -p 3001
```

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Styles Not Appearing

Ensure `tailwind.config.js` has correct content paths and rebuild.

## Support & Documentation

For issues or questions about the BorrowGrid project, refer to the main README.md.

---

## Port Configuration

| Application | Port | URL |
|-------------|------|-----|
| Landing Page | 3000 | http://localhost:3000 |
| Webapp | 3001 | http://app.borrowgrid.subhr.in |
