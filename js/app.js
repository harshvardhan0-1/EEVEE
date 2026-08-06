/**
 * EEVEE Main App
 * Routing, initialization, handlers
 */

// ============ ROUTING ============
function goToPage(page) {
  app.currentPage = page;
  
  switch(page) {
    case 'map': renderMap(); break;
    case 'bookings': renderBookings(); break;
    case 'profile': renderProfile(); break;
    case 'login': renderLogin(); break;
    case 'admin': renderAdmin(); break;
    default: renderMap();
  }
}

function goToStation(stationId) {
  renderStationDetail(stationId);
}

// ============ AUTH HANDLERS ============
function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  
  if (!email || !password) {
    showToast('Please fill in all fields', 'warning');
    return;
  }
  
  const result = app.login(email, password);
  
  if (result.success) {
    showToast(`Welcome ${email}!`, 'success');
    setTimeout(() => goToPage('map'), 500);
  }
}

function handleLogout() {
  app.logout();
  showToast('Logged out', 'success');
  goToPage('map');
}

// ============ BOOKING HANDLERS ============
function showReservationModal(stationId) {
  if (!app.isLoggedIn()) {
    showToast('Please login first', 'warning');
    goToPage('login');
    return;
  }
  
  const station = app.getStation(stationId);
  const available = app.getAvailableSlots(stationId);
  
  let selectedSlot = null;
  let selectedDuration = 1;
  
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal" onclick="event.stopPropagation()">
      <div class="modal-header">
        Reserve Charging Slot
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
      </div>
      
      <div class="modal-body">
        <p><strong>${station.name}</strong></p>
        <p style="color: var(--gray-600); font-size: 0.9rem; margin-bottom: 1rem;">${station.address}</p>
        
        <div class="form-group">
          <label>Duration (hours)</label>
          <select onchange="document.getElementById('estimatedCost').textContent = (parseInt(this.value) * 5 * ${station.pricePerKwh}).toLocaleString('en-IN', {style: 'currency', currency: 'INR'}); selectedDuration = parseInt(this.value);">
            <option value="1">1 hour</option>
            <option value="2">2 hours</option>
            <option value="3">3 hours</option>
            <option value="4">4 hours</option>
            <option value="6">6 hours</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Select a Slot (Available: ${available.length})</label>
          <div class="slot-badges" style="margin-top: 1rem;">
            ${available.map(slot => `
              <button type="button" class="slot-badge available" onclick="selectedSlot = '${slot.id}'; document.querySelectorAll('.slot-badge').forEach(s => s.style.opacity = '0.5'); this.style.opacity = '1';">
                ${slot.slotType}-${slot.slotNumber}
              </button>
            `).join('')}
          </div>
        </div>
        
        <div style="background: var(--primary-light); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
          <p style="color: var(--gray-600); margin-bottom: 0.25rem;">Estimated Cost</p>
          <p style="font-size: 1.5rem; font-weight: 700; color: var(--primary); margin: 0;" id="estimatedCost">₹${1 * 5 * station.pricePerKwh}</p>
        </div>
      </div>
      
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
        <button class="btn" onclick="confirmReservation(${stationId}, '${station.id}'); this.closest('.modal-overlay').remove();">Confirm Booking</button>
      </div>
    </div>
  `;
  
  modal.onclick = () => modal.remove();
  document.body.appendChild(modal);
  
  window.selectedSlot = null;
  window.selectedDuration = 1;
}

function confirmReservation(stationId, slotId) {
  if (!window.selectedSlot) {
    showToast('Please select a slot', 'warning');
    return;
  }
  
  const result = app.createBooking(stationId, window.selectedSlot, window.selectedDuration);
  
  if (result.success) {
    showToast(`Booking confirmed! ₹${result.booking.totalAmount}`, 'success');
    setTimeout(() => goToPage('bookings'), 500);
  } else {
    showToast(result.error, 'error');
  }
}

// ============ PAYMENT HANDLERS ============
function initiatePayment(bookingId) {
  const booking = app.getBooking(bookingId);
  if (!booking) return;
  
  showPaymentModal(booking);
}

function processPayment(bookingId) {
  const booking = app.getBooking(bookingId);
  if (!booking) return;
  
  // Simulate payment processing
  showToast('💳 Processing payment...', 'warning');
  
  setTimeout(() => {
    // Simulate successful payment
    booking.paid = true;
    booking.paidAt = new Date();
    app.saveToLocalStorage();
    
    showToast(`✅ Payment successful! ₹${booking.totalAmount} charged`, 'success');
    
    setTimeout(() => {
      showToast('⚡ You can now start charging', 'success');
      renderBookings();
    }, 1000);
  }, 2000);
}

// ============ CHARGING HANDLERS ============
function startCharging(bookingId) {
  const booking = app.getBooking(bookingId);
  
  if (!booking) {
    showToast('Booking not found', 'error');
    return;
  }
  
  // Check if payment is done
  if (!booking.paid) {
    showToast('⚠️ Please complete payment first', 'warning');
    setTimeout(() => initiatePayment(bookingId), 500);
    return;
  }
  
  const result = app.startCharging(bookingId);
  
  if (result.success) {
    showToast('⚡ Charging started!', 'success');
    renderBookings();
  } else {
    showToast(result.error, 'error');
  }
}

function stopCharging(bookingId) {
  const result = app.stopCharging(bookingId);
  
  if (result.success) {
    showToast('✅ Charging stopped', 'success');
    renderBookings();
  } else {
    showToast(result.error, 'error');
  }
}

// ============ TAB SWITCHING ============
function switchTab(tab) {
  document.querySelectorAll('.booking-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.booking-tab-btn').forEach(el => el.classList.remove('active'));
  
  document.getElementById(`${tab}-tab`)?.classList.add('active');
  event.target.classList.add('active');
}

// ============ PROFILE HANDLERS ============
function saveVehicle(event) {
  event.preventDefault();
  
  const vehicle = {
    make: document.getElementById('vehicleMake').value,
    model: document.getElementById('vehicleModel').value,
    plate: document.getElementById('vehiclePlate').value,
    battery: parseInt(document.getElementById('vehicleBattery').value),
  };
  
  app.updateVehicle(vehicle);
  showToast('Vehicle info saved', 'success');
}

function savePayment(event) {
  event.preventDefault();
  
  const payment = {
    brand: document.getElementById('paymentBrand').value,
    lastFour: document.getElementById('paymentLast4').value,
  };
  
  app.currentUser.payment = payment;
  app.saveToLocalStorage();
  showToast('Payment method saved', 'success');
}

// ============ FILTERING ============
function filterStations() {
  const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const charger = document.getElementById('chargerFilter')?.value || '';
  const sort = document.getElementById('sortFilter')?.value || 'nearest';
  
  let filtered = app.stations.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search) || s.locality.toLowerCase().includes(search);
    const matchesCharger = !charger || s.chargerType === charger;
    return matchesSearch && matchesCharger;
  });
  
  if (sort === 'available') {
    filtered.sort((a, b) => app.getAvailableSlotsCount(b.id) - app.getAvailableSlotsCount(a.id));
  }
  
  const container = document.querySelector('.stations-grid');
  if (container) {
    container.innerHTML = filtered.map(s => createStationCard(s)).join('');
  }
}

// ============ MAP INITIALIZATION ============
let map = null;

function initMap() {
  const mapContainer = document.getElementById('map');
  if (!mapContainer || map) return;
  
  map = L.map('map').setView([19.0760, 72.8777], 12);
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map);
  
  app.stations.forEach(station => {
    const available = app.getAvailableSlotsCount(station.id);
    const color = available > 4 ? '#10b981' : available > 0 ? '#f59e0b' : '#ef4444';
    
    const marker = L.circleMarker([station.lat, station.lng], {
      radius: 12,
      fillColor: color,
      color: color,
      weight: 2,
      opacity: 1,
      fillOpacity: 0.8,
    })
      .bindPopup(`
        <strong>${station.name}</strong><br>
        Available: ${available}/${station.totalSlots}<br>
        Price: ₹${station.pricePerKwh}/kWh<br>
        <button style="margin-top: 0.5rem; padding: 0.5rem 1rem; background: var(--primary); color: white; border: none; border-radius: 4px; cursor: pointer; width: 100%;" onclick="goToStation(${station.id})">View Details</button>
      `)
      .addTo(map);
  });
  
  console.log('✅ Map initialized');
}

// ============ ADMIN NAVIGATION ============
function renderAdminOverview() {
  // This is handled in pages.js goToAdminPage()
}

function renderAdminStations() {
  // This is handled in pages.js goToAdminPage()
}

function renderAdminBookings() {
  // This is handled in pages.js goToAdminPage()
}

function renderAdminPricing() {
  // This is handled in pages.js goToAdminPage()
}

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
  try {
    console.log('🚀 EEVEE Starting...');
    console.log('App object:', typeof app);
    console.log('Stations:', stations?.length);
    
    if (!app || !stations) {
      console.error('❌ Data not loaded! Check data.js');
      document.getElementById('app').innerHTML = '<h1 style="padding: 2rem; color: red;">Error: Data not loaded. Check browser console.</h1>';
      return;
    }
    
    app.init();
    console.log('✅ App initialized');
    
    simulators.start();
    console.log('✅ Simulators started');
    
    goToPage(app.isLoggedIn() ? 'map' : 'map');
    console.log('✅ First page rendered');
    
    console.log('✅ EEVEE Ready!');
  } catch (err) {
    console.error('❌ EEVEE Error:', err);
    console.error('Stack:', err.stack);
    document.getElementById('app').innerHTML = `<h1 style="padding: 2rem; color: red;">Error: ${err.message}</h1><pre>${err.stack}</pre>`;
  }
});

// ============ CHART FUNCTIONS ============
function loadOccupancyChart() {
  const ctx = document.getElementById('occupancyChart');
  if (!ctx) return;
  
  // Generate hourly data for today
  const hours = Array.from({length: 24}, (_, i) => {
    const h = i < 10 ? '0' + i : i;
    return h + ':00';
  });
  const occupancy = hours.map(() => Math.floor(Math.random() * 40) + 40); // 40-80%
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: hours,
      datasets: [{
        label: 'Occupancy (%)',
        data: occupancy,
        borderColor: '#1b8a8a',
        backgroundColor: 'rgba(27, 138, 138, 0.08)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#1b8a8a',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 5,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            font: { size: 13, weight: '600' },
            color: '#374151',
            padding: 15,
            usePointStyle: true,
          }
        },
        filler: {
          propagate: true
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          grid: { color: '#f3f4f6', drawBorder: false },
          ticks: {
            callback: v => v + '%',
            color: '#6b7280',
            font: { size: 12 }
          }
        },
        x: {
          grid: { display: false },
          ticks: {
            color: '#6b7280',
            font: { size: 11 }
          }
        }
      }
    }
  });
}

function loadRevenueChart() {
  const ctx = document.getElementById('revenueChart');
  if (!ctx) return;
  
  // Generate last 30 days revenue
  const days = Array.from({length: 30}, (_, i) => i + 1);
  const revenue = days.map(() => Math.floor(Math.random() * 15000) + 5000); // 5k-20k daily
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: days.map(d => 'D' + d),
      datasets: [{
        label: 'Revenue (₹)',
        data: revenue,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.08)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 5,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            font: { size: 13, weight: '600' },
            color: '#374151',
            padding: 15,
            usePointStyle: true,
          }
        }
      },
      scales: {
        y: {
          grid: { color: '#f3f4f6', drawBorder: false },
          ticks: {
            callback: v => '₹' + (v/1000).toFixed(0) + 'k',
            color: '#6b7280',
            font: { size: 12 }
          }
        },
        x: {
          grid: { display: false },
          ticks: {
            color: '#6b7280',
            font: { size: 11 }
          }
        }
      }
    }
  });
}

function loadChargerMixChart() {
  const ctx = document.getElementById('chargerMixChart');
  if (!ctx) return;
  
  const acSlots = app.stations.reduce((sum, s) => sum + s.acSlots, 0);
  const dcSlots = app.stations.reduce((sum, s) => sum + s.dcSlots, 0);
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['AC Charging', 'DC Fast Charging'],
      datasets: [{
        data: [acSlots, dcSlots],
        backgroundColor: ['#3b82f6', '#f59e0b'],
        borderColor: '#fff',
        borderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { size: 13, weight: '600' },
            color: '#374151',
            padding: 20,
            usePointStyle: true,
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(0);
              return context.label + ': ' + context.parsed + ' (' + percentage + '%)';
            }
          }
        }
      }
    }
  });
}

// ============ KEYBOARD SHORTCUTS ============
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelector('.modal-overlay')?.remove();
  }
});

console.log('✅ App loaded');
