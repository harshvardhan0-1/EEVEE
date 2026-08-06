/**
 * EEVEE Mock Data
 * Production data matching Lovable design
 */

// 10 EV Charging Stations
const stations = [
  {
    id: 1,
    name: 'Tata Power EV Charging Station',
    locality: 'BKC',
    address: 'G Block, Bandra Kurla Complex, Bandra East · Mumbai',
    lat: 19.0658,
    lng: 72.8683,
    pricePerKwh: 18,
    chargerType: 'DC Fast',
    totalSlots: 7,
    acSlots: 3,
    dcSlots: 4,
    image: 'https://imgs.search.brave.com/cHoufNqNrhG3aUoE3r7OwkXoI6xlGyHBIo5Wl3TEMaw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9TRUxMRVIvRGVm/YXVsdC8yMDIzLzIv/TksvVlYvTVAvMTgz/NTkwMy90YXRhLXBv/d2VyLTI1a3ctZXYt/Y2hhcmdpbmctc3Rh/dGlvbi0xMDAweDEw/MDAuanBn',
  },
  {
    id: 2,
    name: 'Statiq Charging Station',
    locality: 'Andheri West',
    address: 'Lokhandwala Complex, Andheri West · Mumbai',
    lat: 19.1362,
    lng: 72.8296,
    pricePerKwh: 15,
    chargerType: 'AC',
    totalSlots: 6,
    acSlots: 4,
    dcSlots: 2,
    image: 'https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2022/01/Statiq-EV-charging-station-at-Forum-Fiza-Mall-in-Mangalore--1643371363.jpg',
  },
  {
    id: 3,
    name: 'ChargeZone',
    locality: 'Powai',
    address: 'Hiranandani Gardens, Powai · Mumbai',
    lat: 19.1176,
    lng: 72.9060,
    pricePerKwh: 16,
    chargerType: 'DC Fast',
    totalSlots: 7,
    acSlots: 3,
    dcSlots: 4,
    image: 'https://www.manufacturingtodayindia.com/cloud/2025/04/25/Q8utkLCq-Chargezone-Charging-Station-1200x675.jpg',
  },
  {
    id: 4,
    name: 'Ather Grid',
    locality: 'Lower Parel',
    address: 'Kamala Mills Compound, Lower Parel · Mumbai',
    lat: 19.0176,
    lng: 72.8308,
    pricePerKwh: 14,
    chargerType: 'DC Fast',
    totalSlots: 4,
    acSlots: 2,
    dcSlots: 2,
    image: 'https://rushlane.com/wp-content/uploads/2020/10/new-ather-electric-charging-station-location-india-2-600x338.jpg',
  },
  {
    id: 5,
    name: 'BP Pulse',
    locality: 'Worli',
    address: 'Dr. Annie Besant Road, Worli · Mumbai',
    lat: 19.0168,
    lng: 72.8175,
    pricePerKwh: 19,
    chargerType: 'DC Fast',
    totalSlots: 6,
    acSlots: 2,
    dcSlots: 4,
    image: 'https://esgnews.com/wp-content/uploads/2023/09/bp-pulse-EV-charging-1024x540.webp',
  },
  {
    id: 6,
    name: 'Tata Power Charging Hub',
    locality: 'Colaba',
    address: 'Shahid Bhagat Singh Road, Colaba · Mumbai',
    lat: 18.9067,
    lng: 72.8147,
    pricePerKwh: 17,
    chargerType: 'DC Fast',
    totalSlots: 5,
    acSlots: 2,
    dcSlots: 3,
    image: 'https://imgs.search.brave.com/cHoufNqNrhG3aUoE3r7OwkXoI6xlGyHBIo5Wl3TEMaw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9TRUxMRVIvRGVm/YXVsdC8yMDIzLzIv/TksvVlYvTVAvMTgz/NTkwMy90YXRhLXBv/d2VyLTI1a3ctZXYt/Y2hhcmdpbmctc3Rh/dGlvbi0xMDAweDEw/MDAuanBn',
  },
  {
    id: 7,
    name: 'Magniq EV Station',
    locality: 'Malad West',
    address: 'Link Road, Malad West · Mumbai',
    lat: 19.1872,
    lng: 72.8484,
    pricePerKwh: 13,
    chargerType: 'AC',
    totalSlots: 5,
    acSlots: 3,
    dcSlots: 2,
    image: 'https://cdn.prod.website-files.com/60085ab794a5304e9c4e73d6/66211aa2d7ff855bc0de76c5_EV%20Chargers.avif',
  },
  {
    id: 8,
    name: 'Statiq',
    locality: 'Vashi, Navi Mumbai',
    address: 'Sector 17, Vashi, Navi Mumbai · Navi Mumbai',
    lat: 19.0771,
    lng: 72.9988,
    pricePerKwh: 13,
    chargerType: 'AC',
    totalSlots: 8,
    acSlots: 5,
    dcSlots: 3,
    image: 'https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2022/01/Statiq-EV-charging-station-at-Forum-Fiza-Mall-in-Mangalore--1643371363.jpg',
  },
  {
    id: 9,
    name: 'ChargeZone',
    locality: 'Thane West',
    address: 'Ghodbunder Road, Thane West · Thane',
    lat: 19.2183,
    lng: 72.9781,
    pricePerKwh: 15,
    chargerType: 'DC Fast',
    totalSlots: 7,
    acSlots: 3,
    dcSlots: 4,
    image: 'https://www.manufacturingtodayindia.com/cloud/2025/04/25/Q8utkLCq-Chargezone-Charging-Station-1200x675.jpg',
  },
  {
    id: 10,
    name: 'Ather Grid',
    locality: 'Borivali',
    address: 'S.V. Road, Borivali West · Mumbai',
    lat: 19.2288,
    lng: 72.8583,
    pricePerKwh: 14,
    chargerType: 'DC Fast',
    totalSlots: 8,
    acSlots: 3,
    dcSlots: 5,
    image: 'https://rushlane.com/wp-content/uploads/2020/10/new-ather-electric-charging-station-location-india-2-600x338.jpg',
  },
];

// Generate slots with realistic statuses
const slots = [];
const slotStatuses = ['Available', 'Occupied', 'Reserved', 'Offline', 'Charging'];

stations.forEach(station => {
  for (let i = 1; i <= station.totalSlots; i++) {
    const isAC = i <= station.acSlots;
    const slotType = isAC ? 'AC' : 'DC';
    
    slots.push({
      id: `${station.id}-${i}`,
      stationId: station.id,
      slotNumber: i,
      slotType: slotType,
      status: slotStatuses[Math.floor(Math.random() * slotStatuses.length)],
    });
  }
});

// Default user data
const defaultUser = {
  id: null,
  name: '',
  email: '',
  phone: '',
  role: 'user',
  vehicle: {
    make: '',
    model: '',
    plate: '',
    battery: 60,
  },
  payment: {
    brand: 'RuPay',
    lastFour: '****',
  },
};

console.log(`✅ Loaded ${stations.length} stations and ${slots.length} slots`);
