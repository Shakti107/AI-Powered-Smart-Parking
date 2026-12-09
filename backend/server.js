const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/dist'))); // For production

// Mock parking data
let parkingSlots = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  status: Math.random() > 0.7 ? 'available' : 'occupied',
  occupiedBy: null,
  lastUpdated: new Date(),
  confidence: Math.floor(Math.random() * 20) + 80 // AI confidence %
}));

// Mock users for auth
const mockUsers = [
  { id: 1, email: 'user@example.com', name: 'John Doe', token: 'smartpark_user_1' },
  { id: 2, email: 'admin@example.com', name: 'Admin', role: 'admin', token: 'smartpark_admin' }
];

// API Routes
// Auth
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = mockUsers.find(u => u.email === email && password === 'password');
  if (user) {
    res.json({ success: true, token: user.token, user });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Payments mock UPI
app.post('/api/payments', (req, res) => {
  const { slotId, amount, token } = req.body;
  if (!token || !mockUsers.find(u => u.token === token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  // Mock UPI processing
  setTimeout(() => {
    res.json({ 
      success: true, 
      transactionId: 'upi_' + Date.now(),
      message: 'Payment successful via UPI! ₹' + amount + ' charged.'
    });
  }, 1000);
});

// Parking
app.get('/api/slots', (req, res) => {
  res.json(parkingSlots);
});

app.post('/api/book/:slotId', (req, res) => {
  const slotId = parseInt(req.params.slotId);
  const { token } = req.body;
  if (!token || !mockUsers.find(u => u.token === token)) {
    return res.status(401).json({ error: 'Unauthorized - login required' });
  }
  const slot = parkingSlots.find(s => s.id === slotId);
  
  if (slot && slot.status === 'available') {
    slot.status = 'occupied';
    const user = mockUsers.find(u => u.token === token);
    slot.occupiedBy = user ? user.name : 'User';
    slot.lastUpdated = new Date();
    
    // Broadcast update
    io.emit('slotUpdate', slot);
    
    res.json({ success: true, slot, message: 'Parking booked successfully!' });
  } else {
    res.status(400).json({ error: 'Slot not available' });
  }
});

app.get('/api/stats', (req, res) => {
  const available = parkingSlots.filter(s => s.status === 'available').length;
  const occupied = parkingSlots.length - available;
  
  res.json({
    totalSlots: parkingSlots.length,
    available,
    occupied,
    utilization: Math.round((occupied / parkingSlots.length) * 100)
  });
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Send initial slots data
  socket.emit('slotsUpdate', parkingSlots);
  
  // Simulate real-time AI updates every 5-15 seconds
  const aiInterval = setInterval(() => {
    const randomSlot = parkingSlots[Math.floor(Math.random() * parkingSlots.length)];
    const wasOccupied = randomSlot.status === 'occupied';
    
    // 20% chance to change status (simulate AI detection)
    if (Math.random() < 0.2) {
      randomSlot.status = wasOccupied ? 'available' : 'occupied';
      randomSlot.occupiedBy = randomSlot.status === 'occupied' ? 'AI_Detected_' + Date.now() : null;
      randomSlot.confidence = Math.floor(Math.random() * 15) + 85;
      randomSlot.lastUpdated = new Date();
      
      io.emit('slotUpdate', randomSlot);
    }
  }, 5000 + Math.random() * 10000);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    clearInterval(aiInterval);
  });
});

// Serve React app in production
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Frontend: http://localhost:5173`);
  console.log(`🔌 WebSocket: ws://localhost:${PORT}`);
});

