import { useState } from 'react'
import axios from 'axios'
import WeatherCard from './components/WeatherCard'
import './index.css'
import { Search } from 'lucide-react'

function App() {
  const [city, setCity] = useState('')
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/weather'

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!city.trim()) return

    setLoading(true)
    setError('')
    setWeatherData(null)

    try {
      const response = await axios.get(`${API_URL}?city=${encodeURIComponent(city)}`)
      setWeatherData(response.data)
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || 'Failed to fetch weather data. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>Weather Forecast</h1>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input 
          type="text" 
          placeholder="Enter city name..." 
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          <Search size={20} />
        </button>
      </form>

      {error && <div className="error-msg">{error}</div>}
      
      {loading && <div style={{textAlign: 'center', color: '#0284c7'}}>Loading...</div>}

      {weatherData && <WeatherCard data={weatherData} />}
    </div>
  )
}

export default App
