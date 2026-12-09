# 🚀 Smart Parking System - Futuristic AI Dashboard

Premium full-stack Smart Parking app with Tesla-style dark neon teal UI, real-time AI car detection, map navigation, admin analytics.

## ✨ Features
- **Futuristic UI**: Dark gradient (#0B0F1A), neon teal glows (#14F1D9), glassmorphism, smooth anims
- **Screens**: Home (stats), Parking Slots (grid/book), Map Navigation (animated route), Admin (heatmap/alerts)
- **Real-time**: WebSocket slot updates
- **AI**: YOLOv8 + OpenCV car detection → slot occupancy mapping
- **APIs**: Slots, booking (auth), mock UPI payments
- **Theme**: Dark/light toggle
- **Responsive**: Mobile-friendly Tailwind

## 📁 Structure
```
smart-parking-system/
├── frontend/     # React + Vite + Tailwind + Router
│   ├── src/
│   │   ├── pages/ (Home, ParkingSlots, MapNavigation, AdminDashboard)
│   │   ├── components/Navbar.jsx
│   │   ├── hooks/useParkingSlots.js
│   │   └── ...
├── backend/      # Node/Express + Socket.IO (port 3001)
├── ai-service/   # Python YOLO + OpenCV
└── README.md
```

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+ (`brew install node` if `npm` missing)
- Python 3.9+
- Git

### 1. Backend
```bash
cd backend
node server.js
```
- http://localhost:3001

### 2. Frontend
```bash
cd frontend
npm install  # if deps missing
npm run dev
```
- http://localhost:5173

### 3. AI Service
```bash
cd ai-service
pip install -r requirements.txt
python app.py
```
- Connects to backend WebSocket

## 🧪 Testing
- **Login**: POST /api/login `{email: 'user@example.com', password: 'password'}`
- **Book Slot**: Select available slot → token required (mock 'smartpark_user_1')
- **Real-time**: Slots update live (AI/backend)
- **Payments**: POST /api/payments `{slotId, amount: 25, token}`
- **Admin**: Heatmap, alerts auto-generate
- **Map**: Animated route to slot

## 🔧 Customization
- **Colors**: tailwind.config.js (neon-teal etc.)
- **AI**: Update slot_mapping in app.py
- **Mock Data**: parkingSlots array in server.js

## 📱 Mobile / PWA
Responsive out-of-box. Add vite-plugin-pwa for full PWA.

## 🛠 Tech Stack
- **FE**: React 18, Tailwind 3, Vite, Lucide icons
- **BE**: Node/Express 4, Socket.IO 4
- **AI**: Python, Ultralytics YOLOv8, OpenCV 4.10

## 🎯 Demo Commands
```bash
# Terminal 1
cd backend && node server.js

# Terminal 2  
cd frontend && npm run dev

# Terminal 3
cd ai-service && python app.py

# Open browser
open http://localhost:5173
```

**Live Demo**: Navigate slots, book (console token), watch real-time AI updates!

Built with BLACKBOXAI 🚀

