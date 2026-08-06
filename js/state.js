/**
 * EEVEE Global State
 * Enhanced with user profiles and complete booking system
 */

const app = {
  // ============ AUTH STATE ============
  currentUser: null,
  
  // ============ DATA STATE ============
  stations: [],
  slots: [],
  bookings: [],
  allUsers: [],
  
  // ============ UI STATE ============
  currentPage: 'map',
  currentAdminPage: 'overview',
  
  // ============ INITIALIZATION ============
  init() {
    this.stations = stations;
    this.slots = slots;
    this.loadFromLocalStorage();
    console.log('✅ App initialized');
  },
  
  // ============ LOCAL STORAGE ============
  saveToLocalStorage() {
    localStorage.setItem('eevee_user', JSON.stringify(this.currentUser));
    localStorage.setItem('eevee_bookings', JSON.stringify(this.bookings));
    localStorage.setItem('eevee_users', JSON.stringify(this.allUsers));
  },
  
  loadFromLocalStorage() {
    const saved = {
      user: localStorage.getItem('eevee_user'),
      bookings: localStorage.getItem('eevee_bookings'),
      users: localStorage.getItem('eevee_users'),
    };
    
    if (saved.user) this.currentUser = JSON.parse(saved.user);
    if (saved.bookings) this.bookings = JSON.parse(saved.bookings);
    if (saved.users) this.allUsers = JSON.parse(saved.users);
  },
  
  // ============ AUTHENTICATION ============
  login(email, password) {
    const isAdmin = email.toLowerCase() === 'admin@eevee.in';
    const existingUser = this.allUsers.find(u => u.email === email.toLowerCase());
    
    let user;
    if (existingUser) {
      user = existingUser;
      user.lastLogin = new Date();
    } else {
      const initials = email.split('@')[0].substring(0, 2).toUpperCase();
      user = {
        id: Date.now(),
        name: email.split('@')[0],
        email: email.toLowerCase(),
        phone: '+91 98200 98200',
        role: isAdmin ? 'admin' : 'user',
        avatar: initials,
        vehicle: { make: '', model: '', plate: '', battery: 60 },
        payment: { brand: 'RuPay', lastFour: '****' },
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };
      this.allUsers.push(user);
    }
    
    this.currentUser = user;
    this.saveToLocalStorage();
    return { success: true, user };
  },
  
  logout() {
    this.currentUser = null;
    this.saveToLocalStorage();
    return { success: true };
  },
  
  isLoggedIn() {
    return this.currentUser !== null;
  },
  
  isAdmin() {
    return this.currentUser && this.currentUser.role === 'admin';
  },
  
  updateProfile(updates) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    this.currentUser = { ...this.currentUser, ...updates };
    this.saveToLocalStorage();
    return { success: true };
  },
  
  updateVehicle(vehicleData) {
    if (!this.currentUser) return { success: false, error: 'Not logged in' };
    
    this.currentUser.vehicle = { ...this.currentUser.vehicle, ...vehicleData };
    this.saveToLocalStorage();
    return { success: true };
  },
  
  // ============ STATION HELPERS ============
  getStation(stationId) {
    return this.stations.find(s => s.id === stationId);
  },
  
  getStationSlots(stationId) {
    return this.slots.filter(s => s.stationId === stationId);
  },
  
  getSlotStatus(slotId) {
    return this.slots.find(s => s.id === slotId);
  },
  
  getAvailableSlots(stationId) {
    return this.slots.filter(s => s.stationId === stationId && s.status === 'Available');
  },
  
  getAvailableSlotsCount(stationId) {
    return this.getAvailableSlots(stationId).length;
  },
  
  // ============ BOOKING OPERATIONS ============
  createBooking(stationId, slotId, duration) {
    if (!this.currentUser) {
      return { success: false, error: 'You must be logged in' };
    }
    
    const slot = this.getSlotStatus(slotId);
    const station = this.getStation(stationId);
    
    if (!slot || !station) {
      return { success: false, error: 'Station or slot not found' };
    }
    
    if (slot.status !== 'Available') {
      return { success: false, error: 'This slot is not available' };
    }
    
    const energyPerHour = 5;
    const totalEnergy = energyPerHour * duration;
    const totalAmount = Math.round(totalEnergy * station.pricePerKwh);
    
    slot.status = 'Reserved';
    
    const booking = {
      id: Date.now(),
      userId: this.currentUser.id,
      userEmail: this.currentUser.email,
      stationId,
      stationName: station.name,
      slotId,
      slotNumber: slot.slotNumber,
      slotType: slot.slotType,
      startTime: new Date(),
      duration,
      status: 'Upcoming',
      totalAmount,
      totalEnergy,
      energyDelivered: 0,
      paid: false,
      paidAt: null,
    };
    
    this.bookings.push(booking);
    this.saveToLocalStorage();
    return { success: true, booking };
  },
  
  getBooking(bookingId) {
    return this.bookings.find(b => b.id === bookingId);
  },
  
  getUserBookings(userId) {
    return this.bookings.filter(b => b.userId === userId);
  },
  
  cancelBooking(bookingId) {
    const booking = this.getBooking(bookingId);
    if (!booking) return { success: false, error: 'Booking not found' };
    
    if (booking.status === 'Completed' || booking.status === 'Cancelled') {
      return { success: false, error: 'Cannot cancel this booking' };
    }
    
    booking.status = 'Cancelled';
    const slot = this.getSlotStatus(booking.slotId);
    if (slot) slot.status = 'Available';
    
    this.saveToLocalStorage();
    return { success: true };
  },
  
  // ============ CHARGING OPERATIONS ============
  startCharging(bookingId) {
    const booking = this.getBooking(bookingId);
    if (!booking) return { success: false, error: 'Booking not found' };
    
    if (booking.status !== 'Upcoming') {
      return { success: false, error: 'Can only start from Upcoming status' };
    }
    
    booking.status = 'Active';
    booking.chargeStartTime = new Date();
    
    const slot = this.getSlotStatus(booking.slotId);
    if (slot) slot.status = 'Charging';
    
    this.saveToLocalStorage();
    return { success: true };
  },
  
  stopCharging(bookingId) {
    const booking = this.getBooking(bookingId);
    if (!booking) return { success: false, error: 'Booking not found' };
    
    booking.status = 'Completed';
    booking.chargeEndTime = new Date();
    
    const slot = this.getSlotStatus(booking.slotId);
    if (slot) slot.status = 'Available';
    
    this.saveToLocalStorage();
    return { success: true };
  },
  
  updateChargingProgress(bookingId, energyDelivered) {
    const booking = this.getBooking(bookingId);
    if (!booking) return { success: false };
    
    booking.energyDelivered = Math.min(energyDelivered, booking.totalEnergy);
    
    if (booking.energyDelivered >= booking.totalEnergy && booking.status === 'Active') {
      this.stopCharging(bookingId);
    }
    
    this.saveToLocalStorage();
    return { success: true };
  },
  
  // ============ ADMIN OPERATIONS ============
  getTotalOccupancy() {
    const occupied = this.slots.filter(s => s.status !== 'Available' && s.status !== 'Offline').length;
    return Math.round((occupied / this.slots.length) * 100);
  },
  
  getTodayRevenue() {
    const today = new Date().toDateString();
    return this.bookings
      .filter(b => new Date(b.startTime).toDateString() === today && b.status === 'Completed')
      .reduce((sum, b) => sum + b.totalAmount, 0);
  },
  
  getActiveSessionsCount() {
    return this.bookings.filter(b => b.status === 'Active').length;
  },
  
  getTotalUsers() {
    return this.allUsers.length;
  },
  
  getAllBookings() {
    return this.bookings;
  },
  
  // ============ SIMULATION HELPERS ============
  toggleSlotStatus(slotId) {
    const slot = this.slots.find(s => s.id === slotId);
    if (slot && slot.status === 'Available') {
      slot.status = 'Occupied';
    } else if (slot && slot.status === 'Occupied') {
      slot.status = 'Available';
    }
    this.saveToLocalStorage();
  },
};

console.log('✅ State initialized');
