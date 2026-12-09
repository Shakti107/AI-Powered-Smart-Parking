import { useState } from 'react'
import { Car, User, CheckCircle, XCircle } from 'lucide-react'
import { useParkingSlots } from '../hooks/useParkingSlots'

const ParkingSlots = () => {
  const { slots, stats, loading, bookSlot } = useParkingSlots()
  const [selectedSlot, setSelectedSlot] = useState(null)

  const getSlotStyle = (slot) => {
    if (selectedSlot?.id === slot.id) {
      return 'ring-8 ring-neon-teal/50 shadow-neon-glow-lg scale-110'
    }
    switch (slot.status) {
      case 'available':
        return 'bg-gradient-to-br from-neon-teal/20 to-teal-glow/20 border-neon-teal/50 hover:shadow-neon-glow hover:scale-105'
      case 'occupied':
        return 'bg-gradient-to-br from-red-500/20 to-red-400/20 border-red-500/50 shadow-red-500/30'
      default:
        return 'bg-dark-card/50 border-gray-600/50'
    }
  }

  const getCarIcon = (type = 'sedan') => {
    const icons = {
      sedan: '🚗',
      suv: '🚙',
      hatchback: '🚘'
    }
    return icons[type] || '🚗'
  }

  const handleBookSlot = async () => {
    if (selectedSlot) {
      const result = await bookSlot(selectedSlot.id)
      if (result.success) {
        alert(`✅ Booked Slot ${selectedSlot.id}!`)
        setSelectedSlot(null)
      } else {
        alert('❌ Slot no longer available!')
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-neon-teal/30 border-t-neon-teal rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading parking slots...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-4 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-neon-teal to-teal-glow bg-clip-text text-transparent mb-4">
            Parking Slots
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Real-time AI-powered availability • Last updated {new Date().toLocaleTimeString()}
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8 bg-dark-card/80 backdrop-blur-xl p-6 rounded-3xl border border-teal-glow/30">
            <div className="flex items-center space-x-2 text-neon-teal font-semibold">
              <div className="w-4 h-4 bg-neon-teal rounded-full shadow-neon-glow"></div>
              Available: {stats.available || 0}
            </div>
            <div className="flex items-center space-x-2 text-red-400 font-semibold">
              <div className="w-4 h-4 bg-red-400 rounded-full"></div>
              Occupied: {stats.occupied || 0}
            </div>
            <div className="text-sm text-text-secondary">
              Utilization: {(stats.utilization || 0).toFixed(0)}%
            </div>
          </div>
        </div>

        {/* Slots Grid */}
        <div className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-8 mb-12 shadow-glass">
          <div className="grid grid-cols-6 gap-4 max-w-6xl mx-auto">
            {slots.map(slot => (
              <div
                key={slot.id}
                className={`
                  relative aspect-square rounded-2xl p-4 cursor-pointer transition-all duration-300 group
                  border-4 shadow-lg backdrop-blur-sm
                  ${getSlotStyle(slot)}
                  ${slot.status === 'available' ? 'hover:bg-neon-teal/30 hover:shadow-neon-glow-lg' : ''}
                `}
                onClick={() => slot.status === 'available' && setSelectedSlot(slot)}
              >
                {/* Car Icon */}
                {slot.status === 'occupied' && (
                  <div className="absolute inset-0 flex items-center justify-center text-2xl drop-shadow-lg">
                    {getCarIcon()}
                  </div>
                )}
                
                {/* Status Indicator */}
                {slot.status === 'available' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-neon-teal/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-neon-glow group-hover:shadow-neon-glow-lg transition-all animate-pulse">
                      <CheckCircle size={24} className="text-neon-teal" />
                    </div>
                  </div>
                )}

                {/* Slot Number */}
                <div className="absolute bottom-2 right-2 text-xs font-mono bg-dark-card/90 px-2 py-1 rounded-lg border border-teal-glow/50 shadow-md">
                  {slot.id}
                </div>

                {/* Occupied info */}
                {slot.occupiedBy && (
                  <div className="absolute top-2 left-2 flex items-center space-x-1 text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-lg border border-red-500/50">
                    <User size={12} />
                    <span className="truncate max-w-16">{slot.occupiedBy}</span>
                  </div>
                )}
                
                {/* AI Confidence */}
                {slot.confidence && (
                  <div className="absolute top-2 right-2 text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-lg border border-purple-500/50 font-mono">
                    {slot.confidence.toFixed(0)}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Panel */}
        {selectedSlot && (
          <div className="backdrop-blur-xl bg-gradient-to-b from-dark-card/95 to-dark-card/80 border border-neon-teal/50 rounded-3xl p-8 shadow-neon-glow-lg max-w-2xl mx-auto sticky bottom-12">
            <div className="text-center">
              <div className="inline-block w-20 h-20 bg-gradient-to-br from-neon-teal to-teal-glow rounded-2xl flex items-center justify-center mb-6 shadow-neon-glow-lg animate-glow-pulse">
                <CheckCircle size={32} className="text-dark-primary" />
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Perfect Choice!</h2>
              <p className="text-text-secondary mb-2">Slot {selectedSlot.id}</p>
              <div className="text-sm text-teal-glow font-semibold mb-8">
                Verified Available • AI Confidence: {selectedSlot.confidence?.toFixed(0) || 'N/A'}%
              </div>
              
              <button 
                onClick={handleBookSlot}
                className="w-full bg-gradient-to-r from-neon-teal to-teal-glow text-dark-primary px-8 py-5 rounded-2xl font-bold text-xl shadow-neon-glow-lg hover:shadow-neon-glow animate-glow-pulse transition-all duration-300 flex items-center justify-center space-x-3 mx-auto group hover:scale-[1.02]"
              >
                <Car size={24} />
                <span>🚀 Book & Park Here</span>
                <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin group-hover:opacity-100 opacity-0 transition-opacity" />
              </button>
              
              <button 
                onClick={() => setSelectedSlot(null)}
                className="mt-4 w-full border-2 border-text-secondary/50 text-text-secondary px-8 py-3 rounded-2xl font-semibold text-lg hover:border-neon-teal hover:text-neon-teal hover:bg-neon-teal/10 backdrop-blur-sm transition-all duration-300"
              >
                🔄 Find Another Slot
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ParkingSlots

