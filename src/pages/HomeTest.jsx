import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Home.css'

// TMDB API configuration
const API_KEY = 'cd8a896d0f77153b4a839317eea9e72a'
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original'

export default function HomeTest() {
  const navigate = useNavigate()
  
  // State management for movies and UI
  const [heroMovie, setHeroMovie] = useState(null)
  const [trendingMovies, setTrendingMovies] = useState([])
  const [newThisWeek, setNewThisWeek] = useState([])
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user')
    if (!user) {
      navigate('/login')
      return
    }

    // Load movies on component mount
    fetchMovies()

    // Handle navbar scroll effect
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    
    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navigate])

  // Fetch movies from TMDB API
  const fetchMovies = async () => {
    try {
      // Get trending movies for the week
      const trendingResponse = await fetch(
        `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
      )
      const trendingData = await trendingResponse.json()
      
      if (trendingData.results) {
        setTrendingMovies(trendingData.results)
        setHeroMovie(trendingData.results[0]) // First movie as hero
      }

      // Get new releases
      const newResponse = await fetch(
        `${BASE_URL}/movie/now_playing?api_key=${API_KEY}`
      )
      const newData = await newResponse.json()
      
      if (newData.results) {
        setNewThisWeek(newData.results)
      }
    } catch (error) {
      console.error('Failed to fetch movies:', error)
    }
  }

  // Helper function to truncate long text
  const truncate = (text, maxLength) => {
    if (!text) return ''
    return text.length > maxLength ? text.substring(0, maxLength - 1) + '...' : text
  }

  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo">NETFLIX</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#series">TV Shows</a>
          <a href="#movies">Movies</a>
          <a href="#new">New & Popular</a>
        </div>
      </nav>

      {/* Hero Section */}
      {heroMovie && (
        <div 
          className="hero" 
          style={{ 
            backgroundImage: `url(${IMAGE_BASE_URL}${heroMovie.backdrop_path})` 
          }}
        >
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1 className="hero-title">
              {heroMovie.title || heroMovie.name}
            </h1>
            <p className="hero-overview">
              {truncate(heroMovie.overview, 150)}
            </p>
            <div className="hero-buttons">
              <button className="btn btn-play">Play</button>
              <button className="btn btn-info">More Info</button>
            </div>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <div className="row-container">
        {/* New This Week */}
        <div className="row">
          <h2 className="row-title">New this week</h2>
          <div className="row-posters">
            {newThisWeek.map((movie) => (
              <img 
                key={movie.id} 
                className="poster" 
                src={`${IMAGE_BASE_URL}${movie.poster_path}`} 
                alt={movie.title} 
              />
            ))}
          </div>
        </div>

        {/* Trending Now */}
        <div className="row">
          <h2 className="row-title">Trending Now</h2>
          <div className="row-posters">
            {trendingMovies.map((movie) => (
              <img 
                key={movie.id} 
                className="poster" 
                src={`${IMAGE_BASE_URL}${movie.poster_path}`} 
                alt={movie.title} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
