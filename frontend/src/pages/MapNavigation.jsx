import { useState, useEffect } from 'react'
import { Navigation, MapPin, ChevronLeft, Play, CarFront } from 'lucide-react'

const MapNavigation = () => {
  const [routePoints, setRoutePoints] = useState([
    { lat: 12.9716, lng: 77.5946, name: 'Current Location' },
    { lat: 12.9720, lng: 77.5950, name: 'Turn Left' },
    { lat: 12.9725, lng: 77.5955, name: 'Straight 200m' },
    { lat: 12.9730, lng: 77.5960, name: 'Parking Slot 15' }
  ])
  const [currentStep, setCurrentStep] = useState(0)
  const [isNavigating, setIsNavigating] = useState(false)

  useEffect(() => {
    if (isNavigating) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= routePoints.length - 1) {
            clearInterval(interval)
            setIsNavigating(false)
            return prev
          }
          return prev + 1
        })
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isNavigating, routePoints])

  return (
    <div className="min-h-screen pt-4 pb-12 bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-primary relative overflow-hidden">
      {/* Animated particles background */}
      <div className="absolute inset-0">
        {Array.from({length: 20}).map((_, i) => (
          <div 
            key={i}
            className="absolute w-2 h-2 bg-neon-teal/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Button */}
        <button 
          onClick={() => window.history.back()}
          className="absolute left-4 top-20 p-3 bg-dark-card/80 backdrop-blur-xl border border-teal-glow/30 rounded-2xl hover:bg-dark-card/90 shadow-neon-glow transition-all z-20"
        >
          <ChevronLeft size={24} className="text-text-primary" />
        </button>

        {/* Search Bar */}
        <div className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-4 mb-8 shadow-glass sticky top-24 z-10">
          <div className="relative">
            <Navigation size={24} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Navigate to parking slot..."
              className="w-full pl-12 pr-12 py-4 bg-transparent text-text-primary placeholder-text-secondary border-none focus:outline-none text-xl"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-neon-teal/20 hover:bg-neon-teal/40 rounded-2xl transition-all">
              <MapPin size={20} className="text-neon-teal" />
            </button>
          </div>
        </div>

        {/* Route Progress */}
        <div className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-6 mb-8 shadow-glass">
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex-1 h-2 bg-teal-glow/30 rounded-full shadow-neon-glow">
              <div 
                className="h-2 bg-gradient-to-r from-neon-teal to-teal-glow rounded-full shadow-neon-glow-lg transition-all duration-1000"
                style={{width: `${(currentStep / (routePoints.length - 1)) * 100}%`}}
              />
            </div>
            <div className="text-sm text-text-secondary">
              Step {currentStep + 1} of {routePoints.length}
            </div>
          </div>
          
          <div className="space-y-2">
            {routePoints.map((point, index) => (
              <div key={index} className={`
                flex items-center space-x-3 p-3 rounded-2xl transition-all group
                ${index <= currentStep 
                  ? 'bg-neon-teal/20 border border-neon-teal/50 shadow-neon-glow' 
                  : 'bg-dark-card/50 border border-gray-600/50 hover:bg-dark-card/70'
                }
              `}>
                <div className={`
                  w-8 h-8 rounded-2xl flex items-center justify-center text-sm font-bold
                  ${index === currentStep 
                    ? 'bg-gradient-to-r from-neon-teal to-teal-glow shadow-neon-glow-lg scale-110' 
                    : index < currentStep 
                      ? 'bg-neon-teal/30 text-neon-teal border-2 border-neon-teal/50' 
                      : 'bg-gray-700/50 text-text-secondary'
                  }
                `}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-text-primary">{point.name}</p>
                  <p className="text-xs text-text-secondary">
                    {index === 0 ? 'Starting point' : index < routePoints.length - 1 ? '150m ahead' : 'Destination'}
                  </p>
                </div>
                {index === currentStep && (
                  <div className="w-3 h-3 bg-neon-teal rounded-full animate-ping"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mini Map View */}
        <div className="backdrop-blur-xl bg-dark-card/90 border border-teal-glow/30 rounded-3xl p-8 mb-12 shadow-glass relative overflow-hidden">
          <h3 className="text-2xl font-bold mb-6 text-center text-text-primary">Live Route Map</h3>
          
          {/* Animated Route Path */}
          <div className="relative w-full h-96 rounded-3xl bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-2 border-teal-glow/50 shadow-neon-glow">
            {/* Route Line */}
            <div className="absolute inset-0 m-4">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                {/* Route path with glow */}
                <path 
                  d="M50 250 Q150 200, 200 150 Q250 100, 300 80 Q350 70, 380 100" 
                  stroke="url(#routeGradient)"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-neon-glow"
                >
                  <animate attributeName="stroke-dasharray" from="0 1000" to="1000 1000" dur="5s" repeatCount="indefinite"/>
                </path>
                
                {/* Route gradient */}
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#14F1D9" stopOpacity="0.9">
                      <animate attributeName="stopOpacity" values="0.9;0.6;0.9" dur="2s" repeatCount="indefinite"/>
                    </stop>
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.7">
                      <animate attributeName="stopOpacity" values="0.7;0.4;0.7" dur="2s" repeatCount="indefinite"/>
                    </stop>
                  </linearGradient>
                </defs>

                {/* Waypoints */}
                {routePoints.map((point, index) => (
                  <g key={index}>
                    <circle 
                      cx={50 + index * 80} 
                      cy={250 - index * 40} 
                      r={index === currentStep ? 12 : 8}
                      fill={index === currentStep ? '#14F1D9' : '#00D4FF'}
                      stroke="#0B0F1A"
                      strokeWidth="3"
                      className={index === currentStep ? 'animate-pulse shadow-neon-glow-lg' : ''}
                    >
                      {index === currentStep && (
                        <animate 
                          attributeName="r" 
                          values="8;12;8" 
                          dur="1s" 
                          repeatCount="indefinite"
                        />
                      )}
                    </circle>
                    <text 
                      x={50 + index * 80} 
                      y={250 - index * 40 + 25} 
                      textAnchor="middle"
                      fill="#F9FAFB"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {index + 1}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Car Icon following route */}
            <div 
              className="absolute text-4xl animate-bounce drop-shadow-2xl"
              style={{
                left: `${Math.min(80 + currentStep * 70, 85)}%`,
                top: `${60 - currentStep * 8}%`
              }}
            >
              <CarFront className="text-neon-teal shadow-neon-glow-lg" />
            </div>

            {/* Distance remaining */}
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-center">
              <div className="text-3xl font-bold text-neon-teal drop-shadow-lg mb-1">
                {routePoints.length - 1 - currentStep} steps
              </div>
              <div className="text-sm text-text-secondary">remaining</div>
              <div className="w-24 h-1 bg-neon-teal/50 mx-auto mt-2 rounded-full shadow-neon-glow"></div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="backdrop-blur-xl bg-dark-card/95 border border-teal-glow/50 rounded-3xl p-8 shadow-neon-glow-lg sticky bottom-12 max-w-2xl mx-auto">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
              <span className="text-lg text-text-secondary">GPS Signal: Strong</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => setCurrentStep(0)}
                className="border-2 border-text-secondary/50 text-text-secondary px-8 py-4 rounded-2xl font-bold text-lg hover:border-neon-teal hover:text-neon-teal hover:bg-neon-teal/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center space-x-2 mx-auto"
              >
                <span>↺</span>
                <span>Reset Route</span>
              </button>
              
              <button 
                onClick={() => setIsNavigating(!isNavigating)}
                className={`
                  px-8 py-4 rounded-2xl font-bold text-lg shadow-neon-glow-lg transition-all duration-300 flex items-center justify-center space-x-3 mx-auto w-full
                  ${isNavigating 
                    ? 'bg-gradient-to-r from-red-500/90 to-red-600/90 text-white shadow-red-500/50 hover:shadow-red-500/70 animate-pulse' 
                    : 'bg-gradient-to-r from-neon-teal to-teal-glow text-dark-primary hover:shadow-neon-glow animate-glow-pulse'
                  }
                `}
              >
                {isNavigating ? (
                  <>
                    <span>⏸️</span>
                    <span>Pause Navigation</span>
                  </>
                ) : (
                  <>
                    <Play size={20} />
                    <span>Start Navigation</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-6 border-t border-teal-glow/30">
              <p className="text-sm text-text-secondary">
                ETA: {Math.round((routePoints.length - currentStep) * 45)} seconds
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MapNavigation

