<<<<<<< HEAD
# EEVEE – Smart EV Parking & Charging Platform

A fully functional interactive prototype for discovering, reserving, and managing EV charging slots in Mumbai.

## Quick Start

1. **Open this folder in VS Code**
2. **Install Live Server extension** (if not already installed)
3. **Right-click `index.html` → Open with Live Server**
4. **Browser opens at `localhost:5500`** — app is live

## Project Structure

```
eevee/
├── index.html                 # Entry point (HTML + CDN links)
├── css/
│   └── style.css             # All styling (no frameworks)
├── js/
│   ├── data.js               # Mock data (10 stations, 100 slots)
│   ├── state.js              # Global app state + mutations
│   ├── pages.js              # Page render functions (home, station detail, etc.)
│   ├── components.js         # Reusable DOM builders (cards, modals, etc.)
│   ├── simulators.js         # Live availability + charging progress loops
│   └── app.js                # Main entry point + routing
├── assets/
│   ├── icons/                # SVG icons (if needed)
│   └── images/               # Static images (if needed)
└── README.md                 # This file
```

## Tech Stack

- **HTML5 + CSS3 + Vanilla JavaScript (ES6+)**
- **Leaflet.js** (map + geolocation)
- **No frameworks. No build tools. No npm.**

## Key Features

- ✅ Interactive map of 10 Mumbai EV charging stations
- ✅ Real-time slot availability (simulated)
- ✅ Reserve slots with duration selection
- ✅ My Bookings with charging simulation
- ✅ Start/Stop charging with progress tracking
- ✅ Admin dashboard with analytics
- ✅ Live availability updates every 8-10 seconds
- ✅ Fully responsive (mobile + desktop)
- ✅ Mock authentication (any email works)

## File Purposes

| File | Purpose |
|------|---------|
| `index.html` | Loads all CSS + JS; defines root div for SPA |
| `data.js` | 10 stations + 100 slots (mock data) |
| `state.js` | Global `app` object + all state mutations |
| `pages.js` | Render functions for each page (home, station, bookings, admin, etc.) |
| `components.js` | Reusable UI builders (station card, booking card, modal, etc.) |
| `simulators.js` | `setInterval` loops for availability + charging |
| `app.js` | Routes, page switching, initialization |
| `style.css` | All CSS (responsive, mobile-first) |

## Development Flow

1. Edit a `.js` or `.css` file
2. Save (Ctrl+S)
3. Browser auto-reloads (Live Server)
4. See changes instantly
5. Open DevTools (F12) to debug console

## Deployment

When ready to ship:

```bash
git init
git add .
git commit -m "EEVEE EV Parking Prototype"
git remote add origin https://github.com/YOUR_USERNAME/eevee.git
git push -u origin main
```

Then connect to Vercel (no configuration needed—it detects static sites automatically).

## Notes

- All data is in-browser memory (resets on refresh)
- Authentication is mock (any email + password works)
- Admin email: `admin@eevee.in` (gets admin role)
- Prices always show in ₹ (Indian Rupees)
- Coordinates are realistic Mumbai locations

---

**Built with ❤️ for portfolio + learning**
=======
# EEVEE
Smart EV Charging Platform
>>>>>>> 607334135f22cecba37a05018d664d54d961beef
