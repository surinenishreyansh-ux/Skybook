export const airports = [
  { code: "HYD", city: "Hyderabad", airport: "Rajiv Gandhi Intl.", country: "India" },
  { code: "DEL", city: "New Delhi", airport: "Indira Gandhi Intl.", country: "India" },
  { code: "BOM", city: "Mumbai", airport: "Chhatrapati Shivaji Intl.", country: "India" },
  { code: "BLR", city: "Bengaluru", airport: "Kempegowda Intl.", country: "India" },
  { code: "MAA", city: "Chennai", airport: "Chennai Intl.", country: "India" },
  { code: "GOI", city: "Goa", airport: "Manohar Intl.", country: "India" },
  { code: "CCU", city: "Kolkata", airport: "Netaji Subhash Chandra Bose Intl.", country: "India" },
  { code: "DXB", city: "Dubai", airport: "Dubai Intl.", country: "UAE" },
  { code: "SIN", city: "Singapore", airport: "Changi Intl.", country: "Singapore" },
  { code: "LHR", city: "London", airport: "Heathrow", country: "UK" },
  { code: "AUH", city: "Abu Dhabi", airport: "Zayed Intl.", country: "UAE" },
  { code: "DOH", city: "Doha", airport: "Hamad Intl.", country: "Qatar" },
  { code: "BKK", city: "Bangkok", airport: "Suvarnabhumi Intl.", country: "Thailand" },
  { code: "KUL", city: "Kuala Lumpur", airport: "Kuala Lumpur Intl.", country: "Malaysia" }
];

export const airlinesList = [
  "SkyJet", "IndiFly", "AeroVista", "CloudAir",
  "Air India", "IndiGo", "Vistara", "Emirates",
  "Qatar Airways", "Singapore Airlines", "British Airways", "Etihad"
];

export const seedFlights = [
  // --- HYD -> DXB (Dubai) ---
  { id: "EK-527", airline: "Emirates", logo: "EK", from: "HYD", to: "DXB", depart: "21:10", arrive: "23:35", duration: "4h 25m", stops: 0, price: 14999, rating: 4.9, aircraft: "B777-300ER", baggage: "7kg cabin + 30kg check-in", refundable: true, fare: { basic: 14999, flex: 18999, premium: 24999 } },
  { id: "SJ-333", airline: "SkyJet", logo: "SJ", from: "HYD", to: "DXB", depart: "04:15", arrive: "06:40", duration: "4h 25m", stops: 0, price: 12999, rating: 4.8, aircraft: "B787-9", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 12999, flex: 16999, premium: 21999 } },
  { id: "6E-140", airline: "IndiGo", logo: "6E", from: "HYD", to: "DXB", depart: "13:40", arrive: "16:15", duration: "4h 35m", stops: 0, price: 13499, rating: 4.6, aircraft: "A321neo", baggage: "7kg cabin + 20kg check-in", refundable: false, fare: { basic: 13499, flex: 16499, premium: 20499 } },
  { id: "AI-951", airline: "Air India", logo: "AI", from: "HYD", to: "DXB", depart: "18:25", arrive: "20:55", duration: "4h 30m", stops: 0, price: 13999, rating: 4.7, aircraft: "A350-900", baggage: "7kg cabin + 30kg check-in", refundable: true, fare: { basic: 13999, flex: 17499, premium: 22999 } },
  { id: "FZ-436", airline: "CloudAir", logo: "CA", from: "HYD", to: "DXB", depart: "09:50", arrive: "13:45", duration: "5h 25m", stops: 1, price: 11499, rating: 4.4, aircraft: "B737 MAX", baggage: "7kg cabin + 20kg check-in", refundable: false, fare: { basic: 11499, flex: 14499, premium: 18499 } },

  // --- HYD -> SIN (Singapore) ---
  { id: "SQ-521", airline: "Singapore Airlines", logo: "SQ", from: "HYD", to: "SIN", depart: "23:10", arrive: "06:10", duration: "4h 30m", stops: 0, price: 19499, rating: 4.9, aircraft: "A350-900", baggage: "7kg cabin + 30kg check-in", refundable: true, fare: { basic: 19499, flex: 24499, premium: 31999 } },
  { id: "SJ-808", airline: "SkyJet", logo: "SJ", from: "HYD", to: "SIN", depart: "10:30", arrive: "17:35", duration: "4h 35m", stops: 0, price: 18499, rating: 4.8, aircraft: "B787-8", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 18499, flex: 22999, premium: 29499 } },
  { id: "UK-115", airline: "Vistara", logo: "UK", from: "HYD", to: "SIN", depart: "01:20", arrive: "08:15", duration: "4h 25m", stops: 0, price: 18999, rating: 4.7, aircraft: "A321neo", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 18999, flex: 23499, premium: 30499 } },
  { id: "IF-772", airline: "IndiFly", logo: "IF", from: "HYD", to: "SIN", depart: "15:45", arrive: "23:50", duration: "5h 35m", stops: 1, price: 16299, rating: 4.5, aircraft: "A320neo", baggage: "7kg cabin + 20kg check-in", refundable: false, fare: { basic: 16299, flex: 19999, premium: 25499 } },

  // --- HYD -> LHR (London) ---
  { id: "BA-276", airline: "British Airways", logo: "BA", from: "HYD", to: "LHR", depart: "07:05", arrive: "12:35", duration: "10h 00m", stops: 0, price: 45999, rating: 4.8, aircraft: "B787-10", baggage: "7kg cabin + 2x23kg check-in", refundable: true, fare: { basic: 45999, flex: 54999, premium: 69999 } },
  { id: "AI-161", airline: "Air India", logo: "AI", from: "HYD", to: "LHR", depart: "02:15", arrive: "07:30", duration: "9h 45m", stops: 0, price: 42999, rating: 4.6, aircraft: "B787-8", baggage: "7kg cabin + 2x23kg check-in", refundable: true, fare: { basic: 42999, flex: 51999, premium: 65999 } },
  { id: "EK-529", airline: "Emirates", logo: "EK", from: "HYD", to: "LHR", depart: "10:30", arrive: "19:40", duration: "13h 40m", stops: 1, price: 47499, rating: 4.9, aircraft: "A380-800", baggage: "7kg cabin + 30kg check-in", refundable: true, fare: { basic: 47499, flex: 56999, premium: 72999 } },
  { id: "QR-501", airline: "Qatar Airways", logo: "QR", from: "HYD", to: "LHR", depart: "03:30", arrive: "13:10", duration: "14h 10m", stops: 1, price: 46299, rating: 4.9, aircraft: "A350-1000", baggage: "7kg cabin + 30kg check-in", refundable: true, fare: { basic: 46299, flex: 55499, premium: 70999 } },

  // --- HYD -> BOM (Mumbai) ---
  { id: "SJ-728", airline: "SkyJet", logo: "SJ", from: "HYD", to: "BOM", depart: "07:00", arrive: "08:45", duration: "1h 45m", stops: 0, price: 3999, rating: 4.8, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 3999, flex: 5599, premium: 7999 } },
  { id: "IF-910", airline: "IndiFly", logo: "IF", from: "HYD", to: "BOM", depart: "13:10", arrive: "15:05", duration: "1h 55m", stops: 0, price: 4499, rating: 4.6, aircraft: "A321", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 4499, flex: 6199, premium: 8499 } },
  { id: "6E-531", airline: "IndiGo", logo: "6E", from: "HYD", to: "BOM", depart: "09:30", arrive: "11:15", duration: "1h 45m", stops: 0, price: 3799, rating: 4.7, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 3799, flex: 5299, premium: 7499 } },
  { id: "UK-870", airline: "Vistara", logo: "UK", from: "HYD", to: "BOM", depart: "17:40", arrive: "19:25", duration: "1h 45m", stops: 0, price: 4899, rating: 4.8, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 4899, flex: 6699, premium: 9299 } },
  { id: "AI-620", airline: "Air India", logo: "AI", from: "HYD", to: "BOM", depart: "20:30", arrive: "22:20", duration: "1h 50m", stops: 0, price: 4199, rating: 4.5, aircraft: "A320", baggage: "7kg cabin + 20kg check-in", refundable: true, fare: { basic: 4199, flex: 5899, premium: 8199 } },

  // --- HYD -> BKK (Bangkok) ---
  { id: "TG-330", airline: "CloudAir", logo: "CA", from: "HYD", to: "BKK", depart: "01:30", arrive: "06:45", duration: "3h 45m", stops: 0, price: 13899, rating: 4.7, aircraft: "A330-300", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 13899, flex: 17899, premium: 22899 } },
  { id: "6E-105", airline: "IndiGo", logo: "6E", from: "HYD", to: "BKK", depart: "21:55", arrive: "03:15", duration: "3h 50m", stops: 0, price: 12499, rating: 4.6, aircraft: "A321neo", baggage: "7kg cabin + 20kg check-in", refundable: false, fare: { basic: 12499, flex: 15499, premium: 19999 } },
  { id: "SJ-614", airline: "SkyJet", logo: "SJ", from: "HYD", to: "BKK", depart: "11:20", arrive: "16:40", duration: "3h 50m", stops: 0, price: 13299, rating: 4.8, aircraft: "B737-800", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 13299, flex: 16999, premium: 21499 } },

  // --- HYD -> KUL (Kuala Lumpur) ---
  { id: "MH-199", airline: "AeroVista", logo: "AV", from: "HYD", to: "KUL", depart: "00:15", arrive: "07:10", duration: "4h 25m", stops: 0, price: 14299, rating: 4.6, aircraft: "B737-800", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 14299, flex: 17999, premium: 22999 } },
  { id: "AK-68", airline: "CloudAir", logo: "CA", from: "HYD", to: "KUL", depart: "22:50", arrive: "05:40", duration: "4h 20m", stops: 0, price: 11999, rating: 4.4, aircraft: "A320", baggage: "7kg cabin + 20kg check-in", refundable: false, fare: { basic: 11999, flex: 14999, premium: 18999 } },
  { id: "IF-830", airline: "IndiFly", logo: "IF", from: "HYD", to: "KUL", depart: "08:40", arrive: "15:35", duration: "4h 25m", stops: 0, price: 12899, rating: 4.7, aircraft: "A321neo", baggage: "7kg cabin + 20kg check-in", refundable: true, fare: { basic: 12899, flex: 16299, premium: 20999 } },

  // --- HYD -> AUH (Abu Dhabi) ---
  { id: "EY-275", airline: "Etihad", logo: "EY", from: "HYD", to: "AUH", depart: "21:30", arrive: "23:55", duration: "3h 55m", stops: 0, price: 13999, rating: 4.9, aircraft: "A321neo", baggage: "7kg cabin + 30kg check-in", refundable: true, fare: { basic: 13999, flex: 17999, premium: 23499 } },
  { id: "6E-1411", airline: "IndiGo", logo: "6E", from: "HYD", to: "AUH", depart: "07:20", arrive: "09:40", duration: "3h 50m", stops: 0, price: 11899, rating: 4.6, aircraft: "A320neo", baggage: "7kg cabin + 20kg check-in", refundable: false, fare: { basic: 11899, flex: 14899, premium: 18899 } },
  { id: "AI-943", airline: "Air India", logo: "AI", from: "HYD", to: "AUH", depart: "16:10", arrive: "18:40", duration: "4h 00m", stops: 0, price: 12999, rating: 4.6, aircraft: "A320", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 12999, flex: 16499, premium: 21299 } },

  // --- HYD -> DOH (Doha) ---
  { id: "QR-501A", airline: "Qatar Airways", logo: "QR", from: "HYD", to: "DOH", depart: "03:30", arrive: "05:15", duration: "4h 15m", stops: 0, price: 15499, rating: 4.9, aircraft: "B787-9", baggage: "7kg cabin + 30kg check-in", refundable: true, fare: { basic: 15499, flex: 19499, premium: 25999 } },
  { id: "6E-1304", airline: "IndiGo", logo: "6E", from: "HYD", to: "DOH", depart: "20:10", arrive: "21:55", duration: "4h 15m", stops: 0, price: 12999, rating: 4.6, aircraft: "A320neo", baggage: "7kg cabin + 20kg check-in", refundable: false, fare: { basic: 12999, flex: 15999, premium: 20499 } },

  // --- HYD -> DEL (Delhi) ---
  { id: "SJ-204", airline: "SkyJet", logo: "SJ", from: "HYD", to: "DEL", depart: "06:15", arrive: "08:35", duration: "2h 20m", stops: 0, price: 5499, rating: 4.8, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 5499, flex: 7299, premium: 9999 } },
  { id: "IF-612", airline: "IndiFly", logo: "IF", from: "HYD", to: "DEL", depart: "08:10", arrive: "10:45", duration: "2h 35m", stops: 0, price: 6299, rating: 4.6, aircraft: "A321", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 6299, flex: 8299, premium: 10999 } },
  { id: "AV-441", airline: "AeroVista", logo: "AV", from: "HYD", to: "DEL", depart: "11:30", arrive: "14:20", duration: "2h 50m", stops: 0, price: 5899, rating: 4.7, aircraft: "B737-800", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 5899, flex: 7799, premium: 10499 } },
  { id: "CA-880", airline: "CloudAir", logo: "CA", from: "HYD", to: "DEL", depart: "15:20", arrive: "18:35", duration: "3h 15m", stops: 1, price: 4799, rating: 4.4, aircraft: "A320", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 4799, flex: 6499, premium: 9199 } },
  { id: "UK-828", airline: "Vistara", logo: "UK", from: "HYD", to: "DEL", depart: "17:00", arrive: "19:15", duration: "2h 15m", stops: 0, price: 6499, rating: 4.9, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 6499, flex: 8599, premium: 11499 } },
  { id: "AI-560", airline: "Air India", logo: "AI", from: "HYD", to: "DEL", depart: "20:50", arrive: "23:05", duration: "2h 15m", stops: 0, price: 5699, rating: 4.6, aircraft: "A350-900", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 5699, flex: 7599, premium: 10299 } },

  // --- HYD -> BLR (Bengaluru) ---
  { id: "AV-304", airline: "AeroVista", logo: "AV", from: "HYD", to: "BLR", depart: "09:25", arrive: "10:55", duration: "1h 30m", stops: 0, price: 3299, rating: 4.7, aircraft: "B737-800", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 3299, flex: 4799, premium: 6999 } },
  { id: "CA-516", airline: "CloudAir", logo: "CA", from: "HYD", to: "BLR", depart: "18:40", arrive: "20:25", duration: "1h 45m", stops: 0, price: 2999, rating: 4.4, aircraft: "A320", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 2999, flex: 4299, premium: 6499 } },
  { id: "6E-412", airline: "IndiGo", logo: "6E", from: "HYD", to: "BLR", depart: "06:00", arrive: "07:15", duration: "1h 15m", stops: 0, price: 3199, rating: 4.8, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 3199, flex: 4599, premium: 6799 } },
  { id: "SJ-119", airline: "SkyJet", logo: "SJ", from: "HYD", to: "BLR", depart: "14:20", arrive: "15:40", duration: "1h 20m", stops: 0, price: 3499, rating: 4.7, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 3499, flex: 4999, premium: 7299 } },

  // --- HYD -> MAA (Chennai) ---
  { id: "6E-278", airline: "IndiGo", logo: "6E", from: "HYD", to: "MAA", depart: "08:15", arrive: "09:30", duration: "1h 15m", stops: 0, price: 3149, rating: 4.7, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 3149, flex: 4499, premium: 6699 } },
  { id: "AI-571", airline: "Air India", logo: "AI", from: "HYD", to: "MAA", depart: "17:45", arrive: "19:05", duration: "1h 20m", stops: 0, price: 3399, rating: 4.5, aircraft: "A320", baggage: "7kg cabin + 20kg check-in", refundable: true, fare: { basic: 3399, flex: 4899, premium: 7199 } },

  // --- HYD -> GOI (Goa) ---
  { id: "6E-601", airline: "IndiGo", logo: "6E", from: "HYD", to: "GOI", depart: "11:10", arrive: "12:35", duration: "1h 25m", stops: 0, price: 3899, rating: 4.8, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 3899, flex: 5499, premium: 7899 } },
  { id: "SJ-902", airline: "SkyJet", logo: "SJ", from: "HYD", to: "GOI", depart: "16:40", arrive: "18:05", duration: "1h 25m", stops: 0, price: 4199, rating: 4.8, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 4199, flex: 5899, premium: 8299 } },

  // --- HYD -> CCU (Kolkata) ---
  { id: "6E-544", airline: "IndiGo", logo: "6E", from: "HYD", to: "CCU", depart: "07:45", arrive: "09:55", duration: "2h 10m", stops: 0, price: 4899, rating: 4.6, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 4899, flex: 6699, premium: 9299 } },
  { id: "AI-772", airline: "Air India", logo: "AI", from: "HYD", to: "CCU", depart: "19:15", arrive: "21:30", duration: "2h 15m", stops: 0, price: 5199, rating: 4.6, aircraft: "A320", baggage: "7kg cabin + 20kg check-in", refundable: true, fare: { basic: 5199, flex: 6999, premium: 9699 } },

  // --- DEL -> BOM ---
  { id: "UK-993", airline: "Vistara", logo: "UK", from: "DEL", to: "BOM", depart: "06:00", arrive: "08:10", duration: "2h 10m", stops: 0, price: 5299, rating: 4.9, aircraft: "A321neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 5299, flex: 7199, premium: 9899 } },
  { id: "6E-5001", airline: "IndiGo", logo: "6E", from: "DEL", to: "BOM", depart: "14:15", arrive: "16:25", duration: "2h 10m", stops: 0, price: 4699, rating: 4.7, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 4699, flex: 6399, premium: 8899 } },
  { id: "AI-805", airline: "Air India", logo: "AI", from: "DEL", to: "BOM", depart: "20:00", arrive: "22:15", duration: "2h 15m", stops: 0, price: 4999, rating: 4.6, aircraft: "A350-900", baggage: "7kg cabin + 25kg check-in", refundable: true, fare: { basic: 4999, flex: 6799, premium: 9399 } },

  // --- DEL -> BLR ---
  { id: "6E-2131", airline: "IndiGo", logo: "6E", from: "DEL", to: "BLR", depart: "08:30", arrive: "11:15", duration: "2h 45m", stops: 0, price: 5899, rating: 4.7, aircraft: "A321neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 5899, flex: 7799, premium: 10499 } },
  { id: "UK-813", airline: "Vistara", logo: "UK", from: "DEL", to: "BLR", depart: "17:15", arrive: "20:00", duration: "2h 45m", stops: 0, price: 6399, rating: 4.8, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: true, fare: { basic: 6399, flex: 8399, premium: 11299 } },

  // --- BOM -> BLR ---
  { id: "6E-6101", airline: "IndiGo", logo: "6E", from: "BOM", to: "BLR", depart: "09:10", arrive: "10:45", duration: "1h 35m", stops: 0, price: 3499, rating: 4.7, aircraft: "A320neo", baggage: "7kg cabin + 15kg check-in", refundable: false, fare: { basic: 3499, flex: 4999, premium: 7199 } },
  { id: "AI-639", airline: "Air India", logo: "AI", from: "BOM", to: "BLR", depart: "19:00", arrive: "20:35", duration: "1h 35m", stops: 0, price: 3799, rating: 4.6, aircraft: "A320", baggage: "7kg cabin + 20kg check-in", refundable: true, fare: { basic: 3799, flex: 5299, premium: 7599 } }
];

export function getCheapestPrice(fromCode, toCode) {
  const matches = seedFlights.filter(f => f.from === fromCode && f.to === toCode);
  if (!matches.length) return null;
  return Math.min(...matches.map(f => f.price));
}
