/**
 * EEVEE Reusable Components
 * Production UI builders
 */

function renderHeader() {
  const isLoggedIn = app.isLoggedIn();
  const isAdmin = app.isAdmin();
  const userEmail = isLoggedIn ? app.currentUser.email : '';
  const userInitials = isLoggedIn ? app.currentUser.avatar || userEmail.substring(0, 2).toUpperCase() : '';
  
  return `
    <header>
      <div class="header-container">
        <div class="logo" onclick="goToPage('map'); return false;">
          <div style="width: 40px; height: 40px; background: var(--primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 1.2rem;">E</div>
          EEVEE
        </div>
        
        <nav class="nav-center">
          <a class="nav-link ${app.currentPage === 'map' ? 'active' : ''}" onclick="goToPage('map'); return false;">Map</a>
          ${isLoggedIn ? `<a class="nav-link ${app.currentPage === 'bookings' ? 'active' : ''}" onclick="goToPage('bookings'); return false;">Bookings</a>` : ''}
          ${isLoggedIn ? `<a class="nav-link ${app.currentPage === 'profile' ? 'active' : ''}" onclick="goToPage('profile'); return false;">Profile</a>` : ''}
          ${isAdmin ? `<a class="nav-link ${app.currentPage === 'admin' ? 'active' : ''}" onclick="goToPage('admin'); return false;">Admin</a>` : ''}
        </nav>
        
        <div class="nav-right">
          ${isLoggedIn ? `
            <div class="user-badge">
              <div style="width: 28px; height: 28px; background: var(--primary); border-radius: 6px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 0.75rem;">${userInitials}</div>
              ${userEmail}
            </div>
            <button class="btn-logout" onclick="handleLogout()">Logout</button>
          ` : `
            <button class="btn-login" onclick="goToPage('login')">Login</button>
          `}
        </div>
      </div>
    </header>
  `;
}

function createStationCard(station) {
  const available = app.getAvailableSlotsCount(station.id);
  const occupied = station.totalSlots - available;
  const occupancy = Math.round((occupied / station.totalSlots) * 100);
  
  // IMAGE PLACEHOLDER: Replace the URL below with your own image link or local file path
  // Examples:
  // - Unsplash URL: https://images.unsplash.com/photo-XXXXX?w=400&h=300&fit=crop
  // - Local file: ./images/station-1.jpg
  // - Google Drive: https://lh3.google.com/d/XXXXX
  
  const imageUrl = station.image || 'https://via.placeholder.com/400x300?text=Charging+Station';
  
  return `
    <div class="station-card" onclick="goToStation(${station.id})">
      <div class="station-card-image" style="background-image: url('${imageUrl}'); background-size: cover; background-position: center;">
        <div class="station-card-badge">${station.chargerType}</div>
      </div>
      <div class="station-card-body">
        <div class="station-card-title">${station.name}</div>
        <div class="station-card-address">${station.address}</div>
        <div class="station-card-info">
          <div class="info-item">
            <span class="info-label">Available</span>
            <span class="info-value available">${available}/${station.totalSlots}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Price</span>
            <span class="info-value price">₹${station.pricePerKwh}/kWh</span>
          </div>
          <div class="info-item">
            <span class="info-label">Occupancy</span>
            <span class="info-value">${occupancy}%</span>
          </div>
          <div class="info-item">
            <span class="info-label">Distance</span>
            <span class="info-value">~2.5 km</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function createSlotBadges(stationId) {
  const stationSlots = app.getStationSlots(stationId);
  
  return `
    <div class="slot-badges">
      ${stationSlots.map(slot => `
        <div class="slot-badge ${slot.status.toLowerCase()}">
          ${slot.slotType}-${slot.slotNumber}
          <span>${slot.status}</span>
        </div>
      `).join('')}
    </div>
  `;
}

function createStatCard(label, value, change = null) {
  return `
    <div class="stat-card">
      <div class="stat-label">${label}</div>
      <div class="stat-value">${value}</div>
      ${change ? `<div class="stat-change ${change > 0 ? 'positive' : 'negative'}">${change > 0 ? '+' : ''}${change}% vs yesterday</div>` : ''}
    </div>
  `;
}

function createBookingCard(booking) {
  const progress = booking.totalEnergy > 0 ? Math.round((booking.energyDelivered / booking.totalEnergy) * 100) : 0;
  
  return `
    <div class="booking-item">
      <div class="booking-details">
        <h3>${booking.stationName}</h3>
        <div class="booking-meta">
          <span>Slot #${booking.slotNumber}</span>
          <span>${booking.duration} hour(s)</span>
          <span>₹${booking.totalAmount}</span>
        </div>
        <div style="margin-top: 0.75rem; display: flex; gap: 1rem; flex-wrap: wrap;">
          <span style="font-size: 0.85rem; padding: 0.25rem 0.75rem; border-radius: 4px; background: ${booking.paid ? 'var(--success)' : 'var(--warning)'}; color: white; font-weight: 600;">
            ${booking.paid ? 'Paid' : 'Payment Pending'}
          </span>
        </div>
        ${booking.status === 'Active' ? `
          <div style="margin-top: 1rem;">
            <div style="font-size: 0.9rem; margin-bottom: 0.5rem;">Energy: ${booking.energyDelivered.toFixed(1)} / ${booking.totalEnergy} kWh (${progress}%)</div>
            <div style="background: var(--gray-200); height: 8px; border-radius: 4px; overflow: hidden;">
              <div style="background: var(--success); height: 100%; width: ${progress}%; transition: width 0.3s;"></div>
            </div>
          </div>
        ` : ''}
      </div>
      <div style="display: flex; flex-direction: column; gap: 0.5rem; align-items: flex-end;">
        <span class="booking-status ${booking.status.toLowerCase()}">${booking.status}</span>
        ${booking.status === 'Upcoming' && !booking.paid ? `
          <button class="btn btn-sm" onclick="initiatePayment(${booking.id}); return false;">Pay Now</button>
        ` : ''}
        ${booking.status === 'Upcoming' && booking.paid ? `
          <button class="btn btn-sm" onclick="startCharging(${booking.id}); return false;">Start</button>
        ` : ''}
        ${booking.status === 'Active' ? `
          <button class="btn btn-sm btn-secondary" onclick="stopCharging(${booking.id}); return false;">Stop</button>
        ` : ''}
      </div>
    </div>
  `;
}

function createAdminNav() {
  return `
    <div class="admin-sidebar">
      <div class="admin-logo">
        <span>E</span>
        <div>EEVEE<br><small style="font-size: 0.7rem; opacity: 0.7;">ADMIN</small></div>
      </div>
      
      <ul class="admin-nav">
        <li class="admin-nav-item">
          <button class="admin-nav-link ${app.currentAdminPage === 'overview' ? 'active' : ''}" data-page="overview" onclick="goToAdminPage('overview'); return false;">Overview</button>
        </li>
        <li class="admin-nav-item">
          <button class="admin-nav-link ${app.currentAdminPage === 'stations' ? 'active' : ''}" data-page="stations" onclick="goToAdminPage('stations'); return false;">Stations</button>
        </li>
        <li class="admin-nav-item">
          <button class="admin-nav-link ${app.currentAdminPage === 'bookings' ? 'active' : ''}" data-page="bookings" onclick="goToAdminPage('bookings'); return false;">Bookings</button>
        </li>
        <li class="admin-nav-item">
          <button class="admin-nav-link ${app.currentAdminPage === 'users' ? 'active' : ''}" data-page="users" onclick="goToAdminPage('users'); return false;">Users</button>
        </li>
        <li class="admin-nav-item">
          <button class="admin-nav-link ${app.currentAdminPage === 'analytics' ? 'active' : ''}" data-page="analytics" onclick="goToAdminPage('analytics'); return false;">Analytics</button>
        </li>
        <li class="admin-nav-item">
          <button class="admin-nav-link ${app.currentAdminPage === 'pricing' ? 'active' : ''}" data-page="pricing" onclick="goToAdminPage('pricing'); return false;">Pricing</button>
        </li>
      </ul>
      
      <div class="admin-sidebar-footer">
        <button class="btn-back" onclick="goToPage('map'); return false;">Back to App</button>
      </div>
    </div>
  `;
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="background: none; border: none; color: inherit; cursor: pointer; font-size: 1rem;">×</button>
  `;
  
  // Add fixed positioning styles
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: center;
    gap: 1rem;
    z-index: 2000;
    animation: slideUp 0.3s ease-out;
    border-left: 4px solid ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#f59e0b'};
  `;
  
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

function createEmptyState(icon, title, text) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${icon}</div>
      <div class="empty-state-title">${title}</div>
      <div class="empty-state-text">${text}</div>
    </div>
  `;
}

function showPaymentModal(booking) {
  const user = app.currentUser;
  
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.style.zIndex = '2000';
  modal.innerHTML = `
    <div class="modal" onclick="event.stopPropagation()">
      <div class="modal-header">
        Complete Payment
        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
      </div>
      
      <div class="modal-body">
        <div style="background: var(--primary-light); padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
          <p style="color: var(--gray-600); font-size: 0.9rem; margin-bottom: 0.5rem;">Charging Amount</p>
          <p style="font-size: 2rem; font-weight: 700; color: var(--primary); margin: 0;">₹${booking.totalAmount}</p>
          <p style="color: var(--gray-600); font-size: 0.9rem; margin-top: 0.5rem;">${booking.totalEnergy} kWh @ ₹${app.getStation(booking.stationId).pricePerKwh}/kWh</p>
        </div>
        
        <div style="background: var(--gray-50); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
          <p style="font-weight: 600; margin-bottom: 0.75rem;">Payment Method</p>
          <div style="display: flex; gap: 1rem;">
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
              <input type="radio" name="payment" value="card" checked> Card
            </label>
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
              <input type="radio" name="payment" value="upi"> UPI
            </label>
            <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
              <input type="radio" name="payment" value="wallet"> Wallet
            </label>
          </div>
        </div>
        
        <div style="background: var(--gray-50); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
          <p style="font-weight: 600; margin-bottom: 0.75rem;">Card Details</p>
          <div class="form-group">
            <input type="text" placeholder="Name on card" value="${user.name}" readonly style="background: white;">
          </div>
          <div class="form-group">
            <input type="text" placeholder="Card number" value="${user.payment?.lastFour || '****'}" readonly style="background: white;">
          </div>
        </div>
        
        <div style="text-align: center; padding: 1rem; background: var(--success); color: white; border-radius: 8px; margin-bottom: 1.5rem;">
          <p style="margin: 0; font-weight: 600;">Payment Verified & Secured</p>
        </div>
      </div>
      
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
        <button class="btn" onclick="processPayment(${booking.id}); this.closest('.modal-overlay').remove();" style="background: var(--success);">
          ✓ Pay ₹${booking.totalAmount}
        </button>
      </div>
    </div>
  `;
  
  modal.onclick = () => modal.remove();
  document.body.appendChild(modal);
}

console.log('✅ Components loaded');
