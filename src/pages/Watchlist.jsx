import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getWatchlist, removeFromWatchlist } from '../utils/watchlist'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'
import Button from '../components/Button'
import Toast from '../components/Toast'

const Watchlist = () => {
  const navigate = useNavigate()
  const [watchlist, setWatchlist] = useState([])
  const [toast, setToast] = useState(null)

  useEffect(() => {
    loadWatchlist()
  }, [])

  const loadWatchlist = () => {
    const movies = getWatchlist()
    setWatchlist(movies)
  }

  const handleRemove = (imdbID) => {
    removeFromWatchlist(imdbID)
    loadWatchlist()
    setToast({ message: 'Removed from watchlist', type: 'success' })
  }

  const handleSearch = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar onSearch={handleSearch} />
      
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-2xl font-bold">My Watchlist</h2>
          {watchlist.length > 0 && (
            <span className="text-gray-400">{watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'}</span>
          )}
        </div>

        {watchlist.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-xl mb-4">Your watchlist is empty</div>
            <Button onClick={() => navigate('/dashboard')}>
              Browse Movies
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {watchlist.map((movie) => (
              <div key={movie.imdbID} className="relative group">
                <MovieCard movie={movie} />
                <button
                  onClick={() => handleRemove(movie.imdbID)}
                  className="absolute top-2 right-2 z-20 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove from watchlist"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Watchlist
