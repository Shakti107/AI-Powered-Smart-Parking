import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Home, 
  MapPin, 
  Settings, 
  UserCog, 
  Sun, 
  Moon, 
  Menu, 
  X,
  CarFront 
} from 'lucide-react'

const Navbar = () => {
  const [isDark, setIsDark] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    // Check localStorage or default to dark
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initialDark = savedTheme === 'dark' || (savedTheme === null && prefersDark)
    setIsDark(initialDark)
    
    // Toggle html class for Tailwind dark mode
    if (initialDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    if (newTheme) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <nav className="backdrop-blur-xl bg-dark-card/95 dark:bg-dark-card/95 border-b border-teal-glow/30 shadow-neon-glow sticky top-0 z-50 supports-[backdrop-filter:blur(20px)]:bg-dark-card/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-3 bg-gradient-to-br from-neon-teal to-teal-glow rounded-2xl shadow-neon-glow-lg group-hover:scale-110 transition-all duration-300">
              <CarFront size={24} className="text-dark-primary drop-shadow-lg" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-neon-teal to-teal-glow bg-clip-text text-transparent">
              SmartPark AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2 px-4 py-2 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/10 transition-all duration-300 font-medium group">
              <Home size={20} />
              <span>Home</span>
            </Link>
            <Link to="/slots" className="flex items-center space-x-2 px-4 py-2 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/10 transition-all duration-300 font-medium group">
              <MapPin size={20} />
              <span>Slots</span>
            </Link>
            <Link to="/map" className="flex items-center space-x-2 px-4 py-2 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/10 transition-all duration-300 font-medium group">
              <CarFront size={20} />
              <span>Navigate</span>
            </Link>
            <Link to="/admin" className="flex items-center space-x-2 px-4 py-2 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/10 transition-all duration-300 font-medium group">
              <Settings size={20} />
              <span>Admin</span>
            </Link>
          </div>

          {/* Right side: Theme toggle + Mobile menu */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-2xl bg-dark-card/50 hover:bg-neon-teal/20 border border-teal-glow/50 hover:border-neon-teal text-text-secondary hover:text-neon-teal transition-all duration-300 shadow-md hover:shadow-neon-glow"
              title="Toggle Theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-2xl bg-dark-card/50 hover:bg-neon-teal/20 border border-teal-glow/50 hover:border-neon-teal transition-all duration-300"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-teal-glow/30">
            <div className="flex flex-col space-y-2 pt-4">
              <Link 
                to="/" 
                className="flex items-center space-x-3 px-4 py-3 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/20 transition-all font-medium"
                onClick={() => setMobileOpen(false)}
              >
                <Home size={20} />
                <span>Home</span>
              </Link>
              <Link 
                to="/slots" 
                className="flex items-center space-x-3 px-4 py-3 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/20 transition-all font-medium"
                onClick={() => setMobileOpen(false)}
              >
                <MapPin size={20} />
                <span>Parking Slots</span>
              </Link>
              <Link 
                to="/map" 
                className="flex items-center space-x-3 px-4 py-3 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/20 transition-all font-medium"
                onClick={() => setMobileOpen(false)}
              >
                <CarFront size={20} />
                <span>Navigation</span>
              </Link>
              <Link 
                to="/admin" 
                className="flex items-center space-x-3 px-4 py-3 rounded-2xl text-text-secondary hover:text-neon-teal hover:bg-neon-teal/20 transition-all font-medium"
                onClick={() => setMobileOpen(false)}
              >
                <UserCog size={20} />
                <span>Admin Dashboard</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

