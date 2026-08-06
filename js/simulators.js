/**
 * EEVEE Simulators
 * Live availability and charging updates
 */

let simulators = {
  availabilityInterval: null,
  chargingInterval: null,
  
  start() {
    this.startAvailabilitySimulator();
    this.startChargingSimulator();
    console.log('✅ Simulators started');
  },
  
  stop() {
    if (this.availabilityInterval) clearInterval(this.availabilityInterval);
    if (this.chargingInterval) clearInterval(this.chargingInterval);
  },
  
  startAvailabilitySimulator() {
    this.availabilityInterval = setInterval(() => {
      const randomStation = app.stations[Math.floor(Math.random() * app.stations.length)];
      const stationSlots = app.slots.filter(s => s.stationId === randomStation.id && s.status === 'Available');
      
      if (stationSlots.length > 0) {
        const randomSlot = stationSlots[Math.floor(Math.random() * stationSlots.length)];
        randomSlot.status = 'Occupied';
      } else {
        const occupiedSlots = app.slots.filter(s => s.stationId === randomStation.id && s.status === 'Occupied');
        if (occupiedSlots.length > 0) {
          const slot = occupiedSlots[Math.floor(Math.random() * occupiedSlots.length)];
          slot.status = 'Available';
        }
      }
      
      app.saveToLocalStorage();
    }, 8000 + Math.random() * 2000);
  },
  
  startChargingSimulator() {
    this.chargingInterval = setInterval(() => {
      app.bookings.forEach(booking => {
        if (booking.status === 'Active') {
          booking.energyDelivered = Math.min(
            booking.energyDelivered + 0.083,
            booking.totalEnergy
          );
          
          if (booking.energyDelivered >= booking.totalEnergy) {
            app.stopCharging(booking.id);
          }
        }
      });
      
      app.saveToLocalStorage();
    }, 1000);
  },
};

console.log('✅ Simulators loaded');
