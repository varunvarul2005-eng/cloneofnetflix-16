import { useState, useEffect } from 'react'
import { searchMovies } from '../services/omdb'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'
import Loader from '../components/Loader'
import Toast from '../components/Toast'

const Dashboard = () => {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [toast, setToast] = useState(null)

  const fetchMovies = async (query = 'Batman') => {
    setIsLoading(true)
    setError(null)
    try {
      const results = await searchMovies(query)
      setMovies(results)
      if (results.length === 0) {
        setError('No movies found. Try a different search.')
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch movies')
      setMovies([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies('Batman')
  }, [])

  const handleSearch = (query) => {
    if (query.trim()) {
      fetchMovies(query)
    }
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
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <Loader size="xl" />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-red-500 text-xl mb-4">{error}</div>
            <button
              onClick={() => fetchMovies('Batman')}
              className="px-6 py-3 bg-netflix-red hover:bg-red-700 text-white rounded-md font-semibold transition-colors"
            >
              Reset to Default
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-white text-2xl font-bold mb-6">
              {movies.length > 0 ? 'Movies' : 'No Movies Found'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Dashboard
