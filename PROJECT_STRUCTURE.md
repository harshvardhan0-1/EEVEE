# EEVEE Project Structure

## Complete Folder Layout

```
eevee/
├── index.html                 # Main entry point (HTML + CDN links)
├── README.md                  # Project documentation
├── PROJECT_STRUCTURE.md       # This file
│
├── css/
│   └── style.css             # Complete styling (550+ lines, mobile-responsive)
│
└── js/
    ├── data.js               # Mock data: 10 stations + 100 slots
    ├── state.js              # Global app state + all mutations
    ├── components.js         # Reusable UI builders (cards, modals, etc.)
    ├── pages.js              # Page renderers (home, station, bookings, admin, login)
    ├── simulators.js         # Live simulators (availability + charging)
    └── app.js                # Main entry point (routing, initialization)
```

## File Descriptions

### `index.html` (20 lines)
- Single entry point for SPA
- Loads Leaflet CSS + JS from CDN
- Links all JS files in correct order
- Defines root `#app` div for React-style mounting

### `css/style.css` (800+ lines)
- **Complete** styling with no framework
- CSS variables for theming (colors, spacing, etc.)
- Mobile-first responsive design
- Animations: pulse, slideIn, slideUp
- All components styled: header, cards, modals, forms, tables, etc.

### `js/data.js` (50 lines)
- 10 Mumbai EV charging stations (realistic coordinates)
- 100 charging slots (10 per station)
- All data initialized on page load

**Data includes:**
- Station ID, name, locality, address, lat/lng
- Price per kWh, charger type, total slots
- Slot ID, station ID, slot number, availability status

### `js/state.js` (250+ lines)
- **Global `app` object** — single source of truth
- Auth methods: `login()`, `logout()`, `isLoggedIn()`, `isAdmin()`
- Booking methods: `createBooking()`, `getBooking()`, `cancelBooking()`
- Charging methods: `startCharging()`, `stopCharging()`, `updateChargingProgress()`
- Admin methods: `getTotalOccupancy()`, `getTodayRevenue()`, `getActiveSessionsCount()`
- LocalStorage persistence: `saveToLocalStorage()`, `loadFromLocalStorage()`

**Key invariants:**
- All state mutations go through `app` methods
- State is persisted to localStorage after each mutation
- Slot availability is computed from slots array

### `js/components.js` (350+ lines)
- **Reusable DOM builders** (no JSX, just functions that return HTML strings)
- `renderHeader()` — navbar with auth status
- `createStationCard(station)` — station summary card
- `createBookingCard(booking)` — booking with charging progress
- `createSlotGrid(stationId)` — visual slot grid with colors
- `createReservationModal(stationId)` — full reservation workflow
- `createLoginForm()` — login/register form
- `createStatCard()` — dashboard stat card
- `showToast(message, type)` — notification system
- `createEmptyState()` — placeholder for empty sections

### `js/pages.js` (250+ lines)
- **Complete page renderers**
- `renderHome()` — map + station list
- `renderStationDetail(stationId)` — full station view + slot grid
- `renderBookings()` — my bookings with tabs (active/upcoming/past)
- `renderAdmin()` — dashboard with stats + tables
- `renderLogin()` — login form

Each function:
1. Checks auth if needed
2. Gathers data from `app` state
3. Returns complete HTML string
4. Mounts to `#app` div
5. Initializes page-specific logic (e.g., map)

### `js/simulators.js` (100+ lines)
- **Two concurrent simulators:**
  1. **Availability Simulator** (every 8-10 seconds)
     - Randomly pick 1-2 stations
     - Toggle 1 random available slot
     - Updates UI on home/station pages
  
  2. **Charging Simulator** (every 1 second)
     - Increment energy for all active bookings
     - Auto-complete when fully charged
     - Updates UI on bookings page

- `simulators.start()` — starts both loops
- `simulators.stop()` — stops both loops (cleanup)

### `js/app.js` (350+ lines)
- **Main entry point & routing**
- `goToPage(page)` — router function (home/bookings/admin/login)
- `goToStation(stationId)` — navigate to station detail
- Auth handlers: `handleLogin()`, `handleLogout()`
- Reservation handlers: `showReservationModal()`, `selectSlot()`, `confirmReservation()`
- Charging handlers: `startCharging()`, `stopCharging()`, `cancelBooking()`
- `initMap()` — Leaflet map initialization with markers
- `DOMContentLoaded` — app initialization sequence
- Keyboard shortcuts (ESC to close modals, Ctrl+L to logout)

## Data Flow

```
User Action (click, form submit)
    ↓
Event Handler in app.js
    ↓
State Mutation via app.method()
    ↓
State saved to localStorage
    ↓
Re-render page via pages.js
    ↓
DOM updated (HTML string → DOM)
    ↓
Browser renders
```

## Component Hierarchy

```
#app (root div)
├── <header> (renderHeader)
│   ├── Logo
│   ├── Nav links
│   └── User info + Logout
├── <main>
│   └── Page content (dynamic)
│       ├── Home:
│       │   ├── Map (Leaflet)
│       │   └── Station list (createStationCard × 10)
│       │
│       ├── Station Detail:
│       │   ├── Stats (createStatCard × 4)
│       │   ├── Slot grid (createSlotGrid)
│       │   └── Reserve button
│       │
│       ├── My Bookings:
│       │   ├── Tabs (Active / Upcoming / Past)
│       │   └── Booking cards (createBookingCard)
│       │
│       ├── Admin:
│       │   ├── Stats (createStatCard × 4)
│       │   ├── Stations table
│       │   └── Bookings table
│       │
│       └── Login:
│           └── Form (createLoginForm)
│
├── Modal (createReservationModal)
│   ├── Duration selector
│   ├── Slot grid
│   └── Cost estimate
│
└── Toast (showToast)
    └── Success/error notification
```

## State Mutations Triggered by User Actions

| Action | Handler | State Changes | Simulation |
|--------|---------|---------------|-----------|
| Click "Reserve" | `showReservationModal()` | Opens modal | None |
| Select slot | `selectSlot()` | Sets `selectedSlotId` | None |
| Confirm booking | `confirmReservation()` | Creates booking, marks slot unavailable | None |
| Click "Start Charging" | `startCharging()` | Sets booking status → Active | Progress bar starts incrementing |
| Click "Stop Charging" | `stopCharging()` | Sets booking status → Completed | Progress bar stops, slot becomes available |
| Auto-complete charge | Simulator | Status → Completed | None (automatic) |
| Availability changes | Simulator | Random slots toggle | Home/station pages re-render |

## File Sizes (Approximate)

| File | Lines | Size | Purpose |
|------|-------|------|---------|
| `index.html` | 20 | <1 KB | Entry point |
| `style.css` | 800+ | 25 KB | Complete styling |
| `data.js` | 50 | 3 KB | Mock data |
| `state.js` | 250+ | 10 KB | State management |
| `components.js` | 350+ | 15 KB | UI builders |
| `pages.js` | 250+ | 12 KB | Page renderers |
| `simulators.js` | 100+ | 5 KB | Live simulators |
| `app.js` | 350+ | 15 KB | Main app |
| **Total** | **~2200** | **~85 KB** | Complete app |

## Key Statistics

- **Total lines of code:** ~2,200
- **Total size:** ~85 KB (including comments)
- **External dependencies:** 1 (Leaflet.js via CDN)
- **Build tools required:** 0
- **npm packages:** 0
- **Browsers supported:** All modern (ES6+)

## How to Run

1. Open `/home/claude/eevee/` folder in VS Code
2. Install "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"
4. Browser opens at `http://localhost:5500`
5. App loads, simulators start automatically

## Testing Checklist

- [ ] Map loads centered on Mumbai (19.0760, 72.8777)
- [ ] 10 station markers appear on map
- [ ] Click marker → popup shows station info
- [ ] Click station card → detail page loads
- [ ] Slot grid shows slots with colors (🟢 🔴 ⚡)
- [ ] Login with any email + password
- [ ] Select slot + duration → see estimated cost
- [ ] Confirm booking → appears in "My Bookings"
- [ ] Click "Start Charging" → progress bar animates
- [ ] Progress reaches 100% → auto-complete
- [ ] Admin login (admin@eevee.in) → see dashboard
- [ ] Availability changes every 8-10 seconds
- [ ] Charging progress updates every second
- [ ] Toast notifications appear on success/error
- [ ] Responsive on mobile (375px width)
- [ ] LocalStorage persists bookings on refresh

---

**Ready to test? Open the folder in VS Code and run it! 🚀**
