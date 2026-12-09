import { useState, useEffect } from 'react'
import { 
  BarChart3, 
  Activity, 
  Users, 
  Car, 
  AlertCircle,
  CheckCircle,
  Heatmap 
} from 'lucide-react'
import { useParkingSlots } from '../hooks/useParkingSlots'

const AdminDashboard = () => {
  const { stats, slots } = useParkingSlots()
  const [liveAlerts, setLiveAlerts] = useState([])

  useEffect(() => {
    // Generate mock alerts based on slots data
    const alerts = []
    slots.forEach(slot => {
      if (slot.status === 'occupied' && Math.random() > 0.9) {
        alerts.push({
          type: 'overstay',
          slot: slot.id,
          user: slot.occupiedBy,
          duration: Math.floor(Math.random() * 3) + 1
        })
      }
    })
    setLiveAlerts(alerts.slice(0, 3))
  }, [slots])

  const getHeatmapColor = (intensity) => {
    const colors = [
      'from-green-400/20 to-green-500/20',
      'from-yellow-400/30 to-yellow-500/30', 
      'from-orange-400/40 to-orange-500/40',
      'from-red-400/60 to-red-500/60'
    ]
    return colors[Math.floor(intensity / 25)]
  }

  return (
    <div className="min-h-screen pt-4 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-neon-teal to-teal-glow bg-clip-text text-transparent mb-4">
            Admin Dashboard
          </h1>
          <p className="text-xl text-text-secondary">
            Real-time parking analytics • {new Date().toLocaleTimeString()}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="backdrop-blur-xl group bg-gradient-to-br from-dark-card/90 to-dark-card/70 border border-neon-teal/40 rounded-3xl p-8 shadow-glass hover:shadow-neon-glow-lg transition-all duration-500 hover:-translate-y-2 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="p-4 bg-neon-teal/20 rounded-2xl group-hover:scale-110 transition-transform">
                <CheckCircle size={32} className="text-neon-teal" />
              </div>
              <Activity className="text-neon-teal w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-3xl font-bold text-text-primary mb-1">{stats.available || 0}</h3>
            <p className="text-text-secondary text-sm">Available Slots</p>
            <div className="w-full bg-gray-800 rounded-full h-2 mt-4">
              <div 
                className="bg-neon-teal h-2 rounded-full shadow-neon-glow transition-all duration-1000" 
                style={{width: `${((stats.available || 0) / (stats.totalSlots || 1)) * 100}%`}}
              />
            </div>
          </div>

          <div className="backdrop-blur-xl group bg-gradient-to-br from-dark-card/90 to-dark-card/70 border border-red-500/40 rounded-3xl p-8 shadow-glass hover:shadow-red-500/50 transition-all duration-500 hover:-translate-y-2 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="p-4 bg-red-500/20 rounded-2xl group-hover:scale-110 transition-transform">
                <Car size={32} className="text-red-400" />
              </div>
              <Activity className="text-red-400 w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-3xl font-bold text-text-primary mb-1">{stats.occupied || 0}</h3>
            <p className="text-text-secondary text-sm">Occupied Slots</p>
            <div className="w-full bg-gray-800 rounded-full h-2 mt-4">
              <div 
                className="bg-gradient-to-r from-red-400 to-red-500 h-2 rounded-full shadow-lg transition-all duration-1000" 
                style={{width: `${(stats.utilization || 0)}%`}}
              />
            </div>
          </div>

          {/* More KPI cards... */}
          <div className="backdrop-blur-xl bg-dark-card/90 border border-purple-500/40 rounded-3xl p-8 shadow-glass col-span-2 lg:col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Users size={32} className="text-purple-400" />
              <div>
                <h3 className="text-2xl font-bold text-text-primary">Live Users</h3>
                <p className="text-sm text-text-secondary">Active sessions</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-purple-500/20 rounded-2xl">
                <div className="text-2xl font-bold text-purple-400">127</div>
                <div className="text-xs text-purple-300">Bookings Today</div>
              </div>
              <div className="text-center p-4 bg-teal-glow/20 rounded-2xl">
                <div className="text-2xl font-bold text-teal-glow">₹24,560</div>
                <div className="text-xs text-teal-glow/80">Revenue</div>
              </div>
              <div className="text-center p-4 bg-yellow-500/20 rounded-2xl">
                <div className="text-2xl font-bold text-yellow-400">99.8%</div>
                <div className="text-xs text-yellow-300">AI Accuracy</div>
              </div>
            </div>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-8 shadow-glass">
            <div className="flex items-center space-x-3 mb-6">
              <Heatmap size={32} className="text-neon-teal" />
              <h3 className="text-2xl font-bold text-text-primary">Live Heatmap</h3>
            </div>
            
            <div className="grid grid-cols-6 gap-2 mb-6 p-6 bg-gradient-to-br from-gray-900/70 to-gray-800/50 rounded-3xl border-2 border-gray-700/50">
              {slots.slice(0, 24).map(slot => {
                const intensity = slot.status === 'occupied' ? 75 + Math.floor(Math.random() * 25) : Math.floor(Math.random() * 25)
                return (
                  <div
                    key={slot.id}
                    className={`
                      aspect-square rounded-2xl border-2 shadow-inner transition-all duration-300 hover:scale-110
                      ${slot.status === 'available' 
                        ? 'bg-gradient-to-br from-green-400/30 to-green-500/30 border-green-500/50 shadow-green-500/30 hover:shadow-neon-glow' 
                        : 'bg-gradient-to-br from-red-500/60 to-red-400/60 border-red-500/60 shadow-red-500/50'
                      }
                    `}
                    title={`Slot ${slot.id}: ${slot.status}`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-mono opacity-90">
                      {slot.id}
                    </div>
                    {slot.confidence && (
                      <div className="absolute top-1 right-1 text-xxs bg-black/50 px-1 py-0.5 rounded font-mono">
                        {slot.confidence.toFixed(0)}%
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="grid grid-cols-4 gap-4 text-xs bg-gray-900/50 p-4 rounded-2xl">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-gradient-to-br from-green-400/40 to-green-500/40 rounded border"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-gradient-to-br from-red-500/70 to-red-400/70 rounded border"></div>
                <span>Occupied</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 ring-2 ring-purple-400/50 bg-purple-500/30 rounded border-2 border-purple-500/50"></div>
                <span>AI Confidence</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-1">
            {/* Live Activity Feed */}
            <div className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-6 shadow-glass">
              <h4 className="text-xl font-bold mb-4 flex items-center space-x-2 text-text-primary">
                <Activity size={24} className="text-neon-teal" />
                <span>Live Activity</span>
              </h4>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {[
                  { event: 'AI car detection', slot: 12, time: '2s ago', type: 'success' },
                  { event: 'Slot 7 freed', slot: 7, time: '8s ago', type: 'success' },
                  { event: 'Booking confirmed', slot: 23, time: '15s ago', type: 'info' },
                  { event: 'Overstay alert', slot: 5, time: '23s ago', type: 'warning' },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center space-x-3 p-3 rounded-xl bg-dark-card/50 hover:bg-dark-card/70 transition-all group">
                    <div className={`w-2 h-2 rounded-full ${activity.type === 'success' ? 'bg-green-400' : activity.type === 'warning' ? 'bg-yellow-400' : 'bg-teal-glow'}`} />
                    <div className="flex-1">
                      <p className="font-medium text-text-primary">{activity.event}</p>
                      <p className="text-xs text-text-secondary">Slot {activity.slot} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-6 shadow-glass">
              <h4 className="text-xl font-bold mb-6 text-text-primary">Quick Actions</h4>
              <div className="space-y-3">
                <button className="w-full bg-neon-teal/20 hover:bg-neon-teal/40 text-neon-teal border border-neon-teal/50 px-4 py-3 rounded-2xl font-semibold transition-all group">
                  🔄 Refresh All Sensors
                </button>
                <button className="w-full bg-gradient-to-r from-red-500/90 to-red-600/90 text-white px-4 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-red-500/50 transition-all">
                  🚨 Emergency Clear
                </button>
                <button className="w-full bg-teal-glow/20 hover:bg-teal-glow/40 text-teal-glow border border-teal-glow/50 px-4 py-3 rounded-2xl font-semibold transition-all">
                  📊 Export Analytics
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        {liveAlerts.length > 0 && (
          <div className="backdrop-blur-xl bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-3xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3 text-red-400">
              <AlertCircle size={32} />
              <span>🚨 Live Alerts ({liveAlerts.length})</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveAlerts.map((alert, i) => (
                <div key={i} className="bg-red-500/20 border border-red-500/50 rounded-2xl p-6 group hover:scale-105 transition-all">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="p-2 bg-red-500/30 rounded-xl">
                      <AlertCircle size={24} className="text-red-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-red-300 mb-1">Overstay Detected</h4>
                      <p className="text-red-200 text-sm">Slot {alert.slot} • {alert.duration}h over</p>
                    </div>
                  </div>
                  <button className="w-full bg-red-500/90 hover:bg-red-500 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all">
                    Send Notification
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard

