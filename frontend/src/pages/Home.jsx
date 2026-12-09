import { useState, useEffect } from 'react'
import { Car, MapPin, Clock, DollarSign, Activity } from 'lucide-react'

const Home = () => {
  const [stats, setStats] = useState({
    availableSlots: 45,
    occupiedSlots: 23,
    nearbyParks: 3,
    avgTime: '12 min'
  })

  return (
    <div className="min-h-screen pt-4 pb-12">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-neon-teal to-teal-glow bg-clip-text text-transparent mb-6">
            Find Your Spot Instantly
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
            AI-powered parking with real-time availability and seamless navigation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/slots"
              className="group bg-gradient-to-r from-neon-teal to-teal-glow text-dark-primary px-8 py-4 rounded-2xl font-semibold text-lg shadow-neon-glow-lg hover:shadow-neon-glow animate-glow-pulse transition-all duration-300 flex items-center justify-center space-x-2 mx-auto sm:mx-0"
            >
              <MapPin size={24} />
              <span>Find Parking</span>
            </a>
            <a 
              href="/map"
              className="border-2 border-neon-teal/50 text-neon-teal px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-neon-teal/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center space-x-2 mx-auto sm:mx-0"
            >
              <Car size={24} />
              <span>Navigate</span>
            </a>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="backdrop-blur-xl bg-dark-card/80 border border-teal-glow/30 rounded-3xl p-8 shadow-glass hover:shadow-neon-glow transition-all duration-300 animate-float">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-neon-teal/20 rounded-2xl">
                <MapPin size={28} className="text-neon-teal" />
              </div>
              <div className="text-right">
                <p className="text-text-secondary text-sm">Available</p>
                <p className="text-3xl font-bold text-neon-teal">{stats.availableSlots}</p>
              </div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-dark-card/80 border border-red-500/30 rounded-3xl p-8 shadow-glass hover:shadow-red-500/50 transition-all duration-300 animate-float" style={{animationDelay: '200ms'}}>
            <div className="flex items-center justify-between">
              <div className="p-3 bg-red-500/20 rounded-2xl">
                <Activity size={28} className="text-red-400" />
              </div>
              <div className="text-right">
                <p className="text-text-secondary text-sm">Occupied</p>
                <p className="text-3xl font-bold text-red-400">{stats.occupiedSlots}</p>
              </div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-dark-card/80 border border-teal-glow/30 rounded-3xl p-8 shadow-glass hover:shadow-neon-glow transition-all duration-300 animate-float" style={{animationDelay: '400ms'}}>
            <div className="flex items-center justify-between">
              <div className="p-3 bg-yellow-400/20 rounded-2xl">
                <Clock size={28} className="text-yellow-400" />
              </div>
              <div className="text-right">
                <p className="text-text-secondary text-sm">Avg Wait</p>
                <p className="text-3xl font-bold text-yellow-400">{stats.avgTime}</p>
              </div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-dark-card/80 border border-teal-glow/30 rounded-3xl p-8 shadow-glass hover:shadow-neon-glow transition-all duration-300 animate-float" style={{animationDelay: '600ms'}}>
            <div className="flex items-center justify-between">
              <div className="p-3 bg-purple-500/20 rounded-2xl">
                <DollarSign size={28} className="text-purple-400" />
              </div>
              <div className="text-right">
                <p className="text-text-secondary text-sm">Parks Nearby</p>
                <p className="text-3xl font-bold text-purple-400">{stats.nearbyParks}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Parking Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map((park) => (
            <div key={park} className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-8 shadow-glass hover:shadow-neon-glow hover:-translate-y-2 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-neon-teal/20 rounded-xl">
                  <MapPin size={24} className="text-neon-teal" />
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 bg-neon-teal/20 text-neon-teal text-xs font-semibold rounded-full">1.2km</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-text-primary">Premium Lot {park}</h3>
              <p className="text-text-secondary mb-6">12 spots available • Open 24/7</p>
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-bold text-neon-teal">₹25/hr</span>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Clock size={16} />
                  <span>Avg wait: 3 min</span>
                </div>
              </div>
              <a 
                href="/slots"
                className="w-full bg-gradient-to-r from-neon-teal to-teal-glow text-dark-primary px-6 py-3 rounded-2xl font-semibold text-center block shadow-neon-glow hover:shadow-neon-glow-lg transition-all duration-300 group-hover:scale-[1.02]"
              >
                Book Spot
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home

