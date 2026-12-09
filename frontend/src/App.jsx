import { Routes, Route, Link } from 'react-router-dom'
import ParkingSlots from './pages/ParkingSlots'
import Home from './pages/Home'
import MapNavigation from './pages/MapNavigation'
import AdminDashboard from './pages/AdminDashboard'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-primary to-dark-secondary">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/slots" element={<ParkingSlots />} />
        <Route path="/map" element={<MapNavigation />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  )
}

export default App

