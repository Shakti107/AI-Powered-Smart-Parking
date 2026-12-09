import { useState, useEffect } from 'react'
import io from 'socket.io-client'

const API_BASE = 'http://localhost:3001/api'

let socket

export const useParkingSlots = () => {
  const [slots, setSlots] = useState([])
  const [stats, setStats] = useState({
    totalSlots: 0,
    available: 0,
    occupied: 0,
    utilization: 0
  })
  const [loading, setLoading] = useState(true)

  // Initialize WebSocket
  useEffect(() => {
    socket = io('http://localhost:3001')

    socket.on('connect', () => {
      console.log('✅ Connected to real-time parking updates')
    })

    socket.on('slotsUpdate', (updatedSlots) => {
      setSlots(updatedSlots)
      updateStats(updatedSlots)
    })

    socket.on('slotUpdate', (updatedSlot) => {
      setSlots(prev => prev.map(slot => 
        slot.id === updatedSlot.id ? { ...updatedSlot } : slot
      ))
    })

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from parking server')
    })

    return () => {
      socket?.disconnect()
    }
  }, [])

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [slotsRes, statsRes] = await Promise.all([
          fetch(`${API_BASE}/slots`),
          fetch(`${API_BASE}/stats`)
        ])
        const slotsData = await slotsRes.json()
        const statsData = await statsRes.json()
        setSlots(slotsData)
        setStats(statsData)
      } catch (error) {
        console.error('Failed to fetch parking data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    // Refetch every 30s as fallback
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  const updateStats = (currentSlots) => {
    const available = currentSlots.filter(s => s.status === 'available').length
    const occupied = currentSlots.length - available
    setStats({
      totalSlots: currentSlots.length,
      available,
      occupied,
      utilization: Math.round((occupied / currentSlots.length) * 100) || 0
    })
  }

  const bookSlot = async (slotId) => {
    try {
      const response = await fetch(`${API_BASE}/book/${slotId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      const result = await response.json()
      return result
    } catch (error) {
      console.error('Booking failed:', error)
      return { success: false, error: 'Booking failed' }
    }
  }

  return {
    slots,
    stats,
    loading,
    bookSlot
  }
}

