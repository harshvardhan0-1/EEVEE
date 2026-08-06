/**
 * EEVEE Page Renderers
 */

function renderMap() {
  const html = `
    ${renderHeader()}
    <div style="flex: 1; overflow-y: auto;">
      <div style="max-width: 1400px; margin: 0 auto; padding: 2rem;">
        ${app.isLoggedIn() ? `
          <div class="hero">
            <div class="hero-content">
              <div class="hero-subtitle">⚡ Cleaner miles across Mumbai</div>
              <h2>Welcome back, ${(app.currentUser?.name || 'User').split(' ')[0]}.</h2>
              <p>Real-time availability across Mumbai, Navi Mumbai and Thane. Skip the queue, roll in, plug in.</p>
              <button class="btn-hero" onclick="document.getElementById('map').scrollIntoView({behavior:'smooth'})">Explore stations</button>
            </div>
          </div>
        ` : `
          <div class="hero">
            <div class="hero-content">
              <div class="hero-subtitle">⚡ Smart EV Charging</div>
              <h2>Reserve your slot in seconds.</h2>
              <p>Real-time availability across Mumbai. Skip the queue, roll in, plug in.</p>
              <button class="btn-hero" onclick="goToPage('login')">Get Started</button>
            </div>
          </div>
        `}
        
        <div id="mapContainer" style="width: 100%; height: 500px; border-radius: 12px; border: 1px solid var(--gray-200); margin-bottom: 2rem; background: white;">
          <div id="map" style="width: 100%; height: 100%;"></div>
        </div>
        
        <div style="margin-bottom: 2rem;">
          <div class="map-legend">
            <div class="legend-item">
              <div class="legend-dot available"></div>
              <span>Available</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot few-left"></div>
              <span>Few left</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot full"></div>
              <span>Full</span>
            </div>
            <div style="margin-left: auto; font-size: 0.9rem; color: var(--gray-600);">
              ↻ Updates every 5s
            </div>
          </div>
        </div>
        
        <div class="page-header">
          <h1>Charging stations near you in Mumbai</h1>
          <p>Find available EV charging slots</p>
        </div>
        
        <div class="search-bar">
          <input type="text" class="search-input" placeholder="Search stations..." id="searchInput" onkeyup="filterStations()">
          <select class="filter-select" id="chargerFilter" onchange="filterStations()">
            <option value="">All chargers</option>
            <option value="AC">AC Only</option>
            <option value="DC Fast">DC Fast</option>
          </select>
          <select class="filter-select" id="sortFilter" onchange="filterStations()">
            <option value="nearest">Nearest first</option>
            <option value="available">Available</option>
          </select>
          <button class="btn" onclick="filterStations()">⚡ Available</button>
        </div>
        
        <div class="stations-grid">
          ${app.stations.map(station => createStationCard(station)).join('')}
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('app').innerHTML = html;
  setTimeout(() => initMap(), 100);
  app.currentPage = 'map';
}

function renderStationDetail(stationId) {
  const station = app.getStation(stationId);
  if (!station) {
    renderMap();
    return;
  }
  
  const available = app.getAvailableSlotsCount(stationId);
  
  const html = `
    ${renderHeader()}
    <div style="flex: 1; overflow-y: auto;">
      <div style="max-width: 1200px; margin: 0 auto; padding: 2rem;">
        <div style="margin-bottom: 2rem;">
          <a onclick="goToPage('map'); return false;" style="color: var(--primary); cursor: pointer; font-weight: 600;">← Back to stations</a>
        </div>
        
        <div class="page-header">
          <h1>${station.name}</h1>
          <p>${station.address}</p>
        </div>
        
        <div class="stats-grid">
          ${createStatCard('Available Slots', `${available}/${station.totalSlots}`)}
          ${createStatCard('Price', `₹${station.pricePerKwh}/kWh`)}
          ${createStatCard('Charger Type', station.chargerType)}
          ${createStatCard('Occupancy', Math.round(((station.totalSlots - available) / station.totalSlots) * 100) + '%')}
        </div>
        
        <div class="page-header" style="margin-top: 2rem;">
          <h2>Available Slots</h2>
        </div>
        
        ${createSlotBadges(stationId)}
        
        ${app.isLoggedIn() ? `
          <button class="btn btn-full" onclick="showReservationModal(${stationId}); return false;" style="margin-top: 2rem; padding: 1rem;">
            ⚡ Reserve Charging Slot
          </button>
        ` : `
          <div class="empty-state" style="margin-top: 2rem;">
            <div style="font-size: 1.5rem; margin-bottom: 1rem;">🔐</div>
            <p>Please login to make a booking</p>
            <button class="btn" onclick="goToPage('login'); return false;" style="margin-top: 1rem;">Login Now</button>
          </div>
        `}
      </div>
    </div>
  `;
  
  document.getElementById('app').innerHTML = html;
  app.currentPage = 'station';
}

function renderBookings() {
  if (!app.isLoggedIn()) {
    goToPage('login');
    return;
  }
  
  const userBookings = app.getUserBookings(app.currentUser.id);
  const upcoming = userBookings.filter(b => b.status === 'Upcoming');
  const active = userBookings.filter(b => b.status === 'Active');
  const past = userBookings.filter(b => b.status === 'Completed' || b.status === 'Cancelled');
  
  const html = `
    ${renderHeader()}
    <div style="flex: 1; overflow-y: auto;">
      <div style="max-width: 1200px; margin: 0 auto; padding: 2rem;">
        <div class="page-header">
          <h1>My Bookings</h1>
          <p>Active and past charging reservations.</p>
        </div>
        
        <div class="booking-tabs">
          <button class="booking-tab-btn active" onclick="switchTab('upcoming'); return false;">Upcoming (${upcoming.length})</button>
          <button class="booking-tab-btn" onclick="switchTab('active'); return false;">Active (${active.length})</button>
          <button class="booking-tab-btn" onclick="switchTab('history'); return false;">History (${past.length})</button>
        </div>
        
        <div id="upcoming-tab" class="booking-content active">
          ${upcoming.length > 0 
            ? upcoming.map(b => createBookingCard(b)).join('')
            : createEmptyState('📅', 'No upcoming reservations.', 'Find a station on the map.')
          }
        </div>
        
        <div id="active-tab" class="booking-content">
          ${active.length > 0 
            ? active.map(b => createBookingCard(b)).join('')
            : createEmptyState('⚡', 'No active sessions.', 'Start charging to see progress here.')
          }
        </div>
        
        <div id="history-tab" class="booking-content">
          ${past.length > 0 
            ? past.map(b => createBookingCard(b)).join('')
            : createEmptyState('✅', 'Past sessions will appear here.', '')
          }
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('app').innerHTML = html;
  app.currentPage = 'bookings';
}

function renderProfile() {
  if (!app.isLoggedIn()) {
    goToPage('login');
    return;
  }
  
  const user = app.currentUser;
  const initials = user.avatar || user.email.substring(0, 2).toUpperCase();
  
  const html = `
    ${renderHeader()}
    <div style="flex: 1; overflow-y: auto;">
      <div style="max-width: 1000px; margin: 0 auto; padding: 2rem;">
        <div class="profile-header">
          <div class="avatar">${initials}</div>
          <div class="profile-info">
            <h2>${user.name}</h2>
            <p>${user.email} · ${user.phone}</p>
          </div>
        </div>
        
        <div class="profile-section">
          <h3>🚗 Vehicle</h3>
          <form class="vehicle-form" onsubmit="saveVehicle(event)">
            <div class="form-group">
              <label>Make</label>
              <input type="text" value="${user.vehicle.make || ''}" id="vehicleMake" placeholder="Tesla">
            </div>
            <div class="form-group">
              <label>Model</label>
              <input type="text" value="${user.vehicle.model || ''}" id="vehicleModel" placeholder="Model 3">
            </div>
            <div class="form-group">
              <label>Plate</label>
              <input type="text" value="${user.vehicle.plate || ''}" id="vehiclePlate" placeholder="AB 12 CD 3456">
            </div>
            <div class="form-group">
              <label>Battery (kWh)</label>
              <input type="number" value="${user.vehicle.battery || 60}" id="vehicleBattery">
            </div>
            <button type="submit" class="btn">Save changes</button>
          </form>
        </div>
        
        <div class="profile-section">
          <h3>💳 Payment method</h3>
          <form onsubmit="savePayment(event)">
            <div class="form-group">
              <label>Brand</label>
              <input type="text" value="${user.payment.brand || 'RuPay'}" id="paymentBrand">
            </div>
            <div class="form-group">
              <label>Last 4</label>
              <input type="text" value="${user.payment.lastFour || '****'}" id="paymentLast4">
            </div>
            <button type="submit" class="btn">Save changes</button>
          </form>
        </div>
        
        <button class="btn btn-danger btn-full" onclick="handleLogout()" style="margin-top: 2rem;">Sign out</button>
      </div>
    </div>
  `;
  
  document.getElementById('app').innerHTML = html;
  app.currentPage = 'profile';
}

function renderLogin() {
  const html = `
    ${renderHeader()}
    <div style="flex: 1; display: flex; align-items: center; justify-content: center; padding: 2rem;">
      <div style="width: 100%; max-width: 400px;">
        <div class="profile-section">
          <h1 style="text-align: center; margin-bottom: 2rem;">Login to EEVEE</h1>
          
          <form onsubmit="handleLogin(event)">
            <div class="form-group">
              <label>Email</label>
              <input type="email" id="loginEmail" placeholder="your@email.com" required>
            </div>
            
            <div class="form-group">
              <label>Password</label>
              <input type="password" id="loginPassword" placeholder="Any password" required>
            </div>
            
            <button type="submit" class="btn btn-full">Login</button>
          </form>
          
          <p style="text-align: center; margin-top: 1rem; color: var(--gray-600); font-size: 0.9rem;">
            Demo: Try <strong>admin@eevee.in</strong> for admin access<br>
            or any email for user access
          </p>
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('app').innerHTML = html;
  app.currentPage = 'login';
}

function renderAdmin() {
  if (!app.isAdmin()) {
    renderMap();
    showToast('Admin access required', 'error');
    return;
  }
  
  const html = `
    ${renderHeader()}
    <div class="admin-wrapper">
      ${createAdminNav()}
      <div class="admin-content" id="adminContent">
        <!-- Content loaded dynamically -->
      </div>
    </div>
  `;
  
  document.getElementById('app').innerHTML = html;
  app.currentPage = 'admin';
  
  // Load initial admin page
  goToAdminPage(app.currentAdminPage || 'overview');
}

function goToAdminPage(page) {
  app.currentAdminPage = page;
  const contentDiv = document.getElementById('adminContent');
  
  if (page === 'overview') {
    contentDiv.innerHTML = `
      <div class="page-header">
        <h1>Overview</h1>
        <p>Live metrics across the network.</p>
      </div>
      
      <div class="stats-grid">
        ${createStatCard('Occupancy', app.getTotalOccupancy() + '%', '8')}
        ${createStatCard('Revenue Today', '₹' + app.getTodayRevenue(), '12')}
        ${createStatCard('Active Sessions', app.getActiveSessionsCount())}
        ${createStatCard('Users', app.getTotalUsers())}
      </div>
      
      <div class="page-header" style="margin-top: 2rem;">
        <h2>Stations status</h2>
      </div>
      
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Station</th>
              <th>City</th>
              <th>Available</th>
              <th>DC Rate</th>
            </tr>
          </thead>
          <tbody>
            ${app.stations.map(s => `
              <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.locality}</td>
                <td>${app.getAvailableSlotsCount(s.id)}/${s.totalSlots}</td>
                <td>₹${s.pricePerKwh}.00</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else if (page === 'stations') {
    contentDiv.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
        <div class="page-header" style="margin: 0;">
          <h1>Stations</h1>
          <p>Manage stations and their slots.</p>
        </div>
        <button class="btn">+ Add station</button>
      </div>
      
      ${app.stations.map(station => `
        <div class="profile-section">
          <div style="display: flex; justify-content: space-between; align-items: start;">
            <div>
              <h3>${station.name} <span style="color: var(--success); font-size: 0.9rem; font-weight: 600;">${app.getAvailableSlotsCount(station.id)}/${station.totalSlots} available</span></h3>
              <p style="color: var(--gray-600); margin-bottom: 1rem;">${station.address}</p>
              <p style="font-weight: 600; margin-bottom: 1rem;">Price/kWh <span style="background: var(--gray-100); padding: 0.25rem 0.75rem; border-radius: 4px;">${station.pricePerKwh}</span></p>
              ${createSlotBadges(station.id)}
            </div>
            <button class="btn btn-danger btn-sm">🗑</button>
          </div>
        </div>
      `).join('')}
    `;
  } else if (page === 'bookings') {
    contentDiv.innerHTML = `
      <div class="page-header">
        <h1>Bookings</h1>
        <p>Approve, cancel, and monitor all reservations.</p>
      </div>
      
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Station</th>
              <th>Slot</th>
              <th>Date</th>
              <th>Duration</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${app.getAllBookings().length > 0 
              ? app.getAllBookings().map(b => `
                <tr>
                  <td>${b.stationName}</td>
                  <td>${b.slotNumber}</td>
                  <td>${new Date(b.startTime).toLocaleDateString()}</td>
                  <td>${b.duration}h</td>
                  <td>₹${b.totalAmount}</td>
                  <td><span class="booking-status ${b.status.toLowerCase()}">${b.status}</span></td>
                </tr>
              `).join('')
              : '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No bookings yet.</td></tr>'
            }
          </tbody>
        </table>
      </div>
    `;
  } else if (page === 'analytics') {
    contentDiv.innerHTML = `
      <div class="page-header">
        <h1>Analytics</h1>
        <p>Monitor occupancy, revenue, and charger utilization metrics.</p>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
        <div class="profile-section">
          <h3 style="margin-bottom: 1.5rem; font-size: 1rem; font-weight: 700; color: var(--gray-900);">Occupancy Trend — Today</h3>
          <div style="position: relative; height: 320px; padding: 1rem 0;">
            <canvas id="occupancyChart"></canvas>
          </div>
        </div>
        
        <div class="profile-section">
          <h3 style="margin-bottom: 1.5rem; font-size: 1rem; font-weight: 700; color: var(--gray-900);">Revenue Performance — Last 30 Days</h3>
          <div style="position: relative; height: 320px; padding: 1rem 0;">
            <canvas id="revenueChart"></canvas>
          </div>
        </div>
      </div>
      
      <div class="profile-section">
        <h3 style="margin-bottom: 1.5rem; font-size: 1rem; font-weight: 700; color: var(--gray-900);">Charger Type Distribution</h3>
        <div style="display: flex; justify-content: center; padding: 1rem 0;">
          <div style="position: relative; height: 300px; width: 350px;">
            <canvas id="chargerMixChart"></canvas>
          </div>
        </div>
      </div>
    `;
    
    // Load charts after DOM is ready
    setTimeout(() => {
      loadOccupancyChart();
      loadRevenueChart();
      loadChargerMixChart();
    }, 100);
    
  } else if (page === 'users') {
    contentDiv.innerHTML = `
      <div class="page-header">
        <h1>Users</h1>
        <p>View all registered users and their activity summary.</p>
      </div>
      
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Bookings</th>
              <th>Sessions Completed</th>
              <th>Total Charged</th>
              <th>Member Since</th>
            </tr>
          </thead>
          <tbody>
            ${app.allUsers.length > 0 ? app.allUsers.map(user => {
              const userBookings = app.bookings.filter(b => b.userId === user.id);
              const completedSessions = userBookings.filter(b => b.status === 'Completed').length;
              const totalCharged = userBookings
                .filter(b => b.status === 'Completed')
                .reduce((sum, b) => sum + b.totalAmount, 0);
              
              return `
                <tr>
                  <td><strong>${user.email}</strong></td>
                  <td>${user.phone}</td>
                  <td><span style="background: ${user.role === 'admin' ? 'var(--danger)' : 'var(--success)'}; color: white; padding: 0.25rem 0.75rem; border-radius: 4px; font-weight: 600; font-size: 0.75rem;">${user.role.toUpperCase()}</span></td>
                  <td>${userBookings.length}</td>
                  <td>${completedSessions}</td>
                  <td>₹${totalCharged.toLocaleString('en-IN')}</td>
                  <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              `;
            }).join('') : '<tr><td colspan="7" style="text-align: center; padding: 2rem;">No users registered yet.</td></tr>'}
          </tbody>
        </table>
      </div>
    `;
    
  } else if (page === 'pricing') {
    contentDiv.innerHTML = `
      <div class="page-header">
        <h1>Pricing</h1>
        <p>Set network-wide rates and fees.</p>
      </div>
      
      <div class="profile-section">
        <form>
          <div class="form-group">
            <label>AC charging (₹/kWh)</label>
            <input type="number" value="14" step="0.01">
          </div>
          <div class="form-group">
            <label>DC fast charging (₹/kWh)</label>
            <input type="number" value="22" step="0.01">
          </div>
          <div class="form-group">
            <label>Reservation fee (₹)</label>
            <input type="number" value="20">
          </div>
          <button type="submit" class="btn">Save</button>
        </form>
        <p style="color: var(--gray-600); font-size: 0.9rem; margin-top: 1rem;">Changes apply to new bookings immediately. Existing reservations keep their locked-in price.</p>
      </div>
    `;
  }
  
  // Update active nav link
  document.querySelectorAll('.admin-nav-link').forEach(link => {
    link.classList.remove('active');
  });
  document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
}

console.log('✅ Pages loaded');
