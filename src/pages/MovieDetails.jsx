import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMovieDetails } from '../services/omdb'
import { addToWatchlist, isInWatchlist } from '../utils/watchlist'
import Navbar from '../components/Navbar'
import Loader from '../components/Loader'
import Button from '../components/Button'
import Toast from '../components/Toast'

const MovieDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [toast, setToast] = useState(null)
  const [inWatchlist, setInWatchlist] = useState(false)

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getMovieDetails(id)
        setMovie(data)
        setInWatchlist(isInWatchlist(id))
      } catch (err) {
        setError(err.message || 'Failed to fetch movie details')
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      fetchMovieDetails()
    }
  }, [id])

  const handleAddToWatchlist = () => {
    if (!movie) return
    
    const result = addToWatchlist({
      imdbID: movie.imdbID,
      Title: movie.Title,
      Year: movie.Year,
      Poster: movie.Poster,
      Type: movie.Type
    })

    if (result.success) {
      setInWatchlist(true)
      setToast({ message: result.message, type: 'success' })
    } else {
      setToast({ message: result.message, type: 'info' })
    }
  }

  const handleSearch = () => {
    // Navigate to dashboard for search
    navigate('/dashboard')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-netflix-black">
        <Navbar onSearch={handleSearch} />
        <div className="flex items-center justify-center min-h-[80vh]">
          <Loader size="xl" />
        </div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-netflix-black">
        <Navbar onSearch={handleSearch} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="text-red-500 text-xl mb-4">{error || 'Movie not found'}</div>
            <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
          </div>
        </div>
      </div>
    )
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
        <Button
          onClick={() => navigate('/dashboard')}
          variant="secondary"
          className="mb-6"
        >
          ← Back to Dashboard
        </Button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Poster */}
          <div className="flex justify-center">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
              alt={movie.Title}
              className="rounded-lg shadow-2xl max-w-full h-auto"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x600?text=No+Poster'
              }}
            />
          </div>

          {/* Details */}
          <div className="text-white">
            <h1 className="text-4xl font-bold mb-4">{movie.Title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-netflix-red rounded-md text-sm font-semibold">
                {movie.Year}
              </span>
              {movie.Rated && movie.Rated !== 'N/A' && (
                <span className="px-3 py-1 bg-gray-700 rounded-md text-sm">
                  {movie.Rated}
                </span>
              )}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="px-3 py-1 bg-gray-700 rounded-md text-sm">
                  {movie.Runtime}
                </span>
              )}
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <span className="px-3 py-1 bg-yellow-600 rounded-md text-sm font-semibold">
                  ⭐ {movie.imdbRating}/10
                </span>
              )}
            </div>

            <div className="space-y-4 mb-6">
              {movie.Genre && movie.Genre !== 'N/A' && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Genre</h3>
                  <p className="text-white">{movie.Genre}</p>
                </div>
              )}

              {movie.Director && movie.Director !== 'N/A' && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Director</h3>
                  <p className="text-white">{movie.Director}</p>
                </div>
              )}

              {movie.Actors && movie.Actors !== 'N/A' && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Cast</h3>
                  <p className="text-white">{movie.Actors}</p>
                </div>
              )}

              {movie.Language && movie.Language !== 'N/A' && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Language</h3>
                  <p className="text-white">{movie.Language}</p>
                </div>
              )}

              {movie.Plot && movie.Plot !== 'N/A' && (
                <div>
                  <h3 className="text-gray-400 text-sm mb-1">Plot</h3>
                  <p className="text-white leading-relaxed">{movie.Plot}</p>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleAddToWatchlist}
                variant={inWatchlist ? 'secondary' : 'primary'}
                disabled={inWatchlist}
              >
                {inWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default MovieDetails
