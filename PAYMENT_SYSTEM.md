# EEVEE Payment System

## Overview

A fully simulated payment system that mimics real payment flow without actual payment processing.

## How It Works

### 1. **Booking Creation**
When user reserves a slot:
- Booking status: `Upcoming`
- Payment status: `paid: false` (unpaid)
- Shows: "⚠️ Payment Pending" badge

### 2. **Payment Initiation**
User clicks "💳 Pay Now" button:
- Shows payment modal
- Displays booking amount
- Selects payment method (Card/UPI/Wallet)
- Enters card details (pre-filled from profile)

### 3. **Payment Processing**
User clicks "✓ Pay ₹XXX":
- Shows: "💳 Processing payment..." (2 seconds)
- Simulates payment gateway processing
- Updates booking: `paid: true`
- Saves to localStorage

### 4. **After Payment**
- Shows: "✅ Payment successful! ₹XXX charged"
- Shows: "⚡ You can now start charging"
- "Pay Now" button changes to "Start" button
- User can now initiate charging

### 5. **Charging Flow**
After payment, user clicks "Start":
- Booking status: `Active`
- Charging begins
- Progress bar animates
- Energy delivered increments every second

## Payment Modal Features

### Payment Methods (UI Only)
- 💳 **Card** — Pre-filled with user's saved card last 4 digits
- 📱 **UPI** — Shows placeholder (not functional)
- 💰 **Wallet** — Shows placeholder (not functional)

### Security Simulation
- Shows "✅ Payment Verified & Secured" message
- Displays cardholder name
- Shows masked card number (last 4 digits)

### Amount Breakdown
- Displays total amount to charge
- Shows energy calculation (kWh × price/kWh)

## Code Structure

### State (state.js)
```javascript
booking.paid = false;        // Payment status
booking.paidAt = null;       // When payment was processed
```

### Components (components.js)
```javascript
showPaymentModal(booking)     // Displays payment modal
```

### Handlers (app.js)
```javascript
initiatePayment(bookingId)    // Opens payment modal
processPayment(bookingId)     // Simulates payment (2 sec delay)
startCharging(bookingId)      // Checks if paid before charging
```

## User Flow

```
1. Browse map → Find station
                    ↓
2. Click station → View details + slots
                    ↓
3. Click "Reserve Slot" → Select duration + slot
                    ↓
4. Confirm booking → Goes to "My Bookings"
                    ↓
5. See "Payment Pending" badge on booking
                    ↓
6. Click "💳 Pay Now" → Payment modal opens
                    ↓
7. Select method + Enter details
                    ↓
8. Click "✓ Pay ₹XXX" → 2 sec processing
                    ↓
9. "✅ Payment successful!" → "Start" button appears
                    ↓
10. Click "Start" → Charging begins with progress bar
```

## Testing Scenarios

### ✅ Successful Payment
1. Reserve a slot
2. Click "Pay Now"
3. Click "✓ Pay" button
4. See success message
5. Click "Start" button
6. Charging progresses

### ⚠️ Without Payment
1. Reserve a slot
2. Click "Start" without paying
3. Get warning: "Please complete payment first"
4. Payment modal opens automatically

### 📊 Payment Persistence
1. Make booking and payment
2. Refresh page
3. Payment status persists in localStorage
4. Can still start charging

## Data Structure

### Booking Object
```javascript
{
  id: 1691234567890,
  userId: 1234567890,
  userEmail: 'user@example.com',
  stationId: 1,
  stationName: 'Tata Power – BKC',
  slotId: '1-1',
  slotNumber: 1,
  slotType: 'DC',
  startTime: Date,
  duration: 2,              // hours
  status: 'Upcoming',       // Upcoming | Active | Completed
  totalAmount: 180,         // ₹
  totalEnergy: 10,          // kWh
  energyDelivered: 0,       // kWh
  paid: false,              // Payment status
  paidAt: null,             // Timestamp when paid
}
```

## Simulation Details

### Processing Delay
```javascript
setTimeout(() => {
  // Simulate 2 second payment processing
  booking.paid = true;
  booking.paidAt = new Date();
}, 2000);
```

### Toast Notifications
- Processing: "💳 Processing payment..."
- Success: "✅ Payment successful! ₹XXX charged"
- Ready: "⚡ You can now start charging"

### Visual Feedback
- Payment pending: Orange/warning color
- Payment successful: Green/success color
- Modal animations: Smooth slide-in

## Extending to Real Payment

To integrate real payment gateway:

### 1. Replace processPayment() in app.js
```javascript
function processPayment(bookingId) {
  const booking = app.getBooking(bookingId);
  
  // Replace with Razorpay/Stripe API
  razorpay.createOrder({
    amount: booking.totalAmount * 100,  // in paise
    currency: 'INR',
    receipt: `EEVEE-${bookingId}`,
  })
  .then(order => {
    // Open payment gateway
    // On success → booking.paid = true
  });
}
```

### 2. Add API Endpoints
- `POST /api/payments/create` — Create payment intent
- `POST /api/payments/verify` — Verify payment token
- `GET /api/payments/status/:id` — Check payment status

### 3. Update Backend State
- Store payment details in database
- Record transaction history
- Generate payment receipts

### 4. Add Receipts
- Email receipt after payment
- Store receipt PDF
- Show receipt in app

## Features Implemented ✅

- [x] Payment modal with methods (Card/UPI/Wallet)
- [x] Pre-filled user card data
- [x] Amount breakdown (energy × rate)
- [x] Processing simulation (2 sec)
- [x] Success/error messages
- [x] Payment status tracking
- [x] localStorage persistence
- [x] "Pay Now" button flow
- [x] Start charging gated by payment
- [x] Payment badges on bookings
- [x] Automatic modal on unpaid booking access

## Test Data

### Payment Methods (All Simulated)
- Card: Pre-filled from user profile
- UPI: Mock UPI ID
- Wallet: Mock wallet balance

### Test Amounts
- 1 hour @ ₹13/kWh = ₹65
- 2 hours @ ₹13/kWh = ₹130
- 3 hours @ ₹13/kWh = ₹195

All payments simulate success after 2 seconds.

---

**This system provides a complete, realistic payment flow experience without requiring actual payment processing credentials.**
