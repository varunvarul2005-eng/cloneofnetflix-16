// Watchlist utility functions for localStorage

export const addToWatchlist = (movie) => {
  const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]')
  
  // Check if movie already exists
  const exists = watchlist.find(m => m.imdbID === movie.imdbID)
  if (exists) {
    return { success: false, message: 'Movie already in watchlist' }
  }
  
  watchlist.push(movie)
  localStorage.setItem('watchlist', JSON.stringify(watchlist))
  return { success: true, message: 'Added to watchlist' }
}

export const removeFromWatchlist = (imdbID) => {
  const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]')
  const updated = watchlist.filter(m => m.imdbID !== imdbID)
  localStorage.setItem('watchlist', JSON.stringify(updated))
  return { success: true }
}

export const getWatchlist = () => {
  return JSON.parse(localStorage.getItem('watchlist') || '[]')
}

export const isInWatchlist = (imdbID) => {
  const watchlist = getWatchlist()
  return watchlist.some(m => m.imdbID === imdbID)
}
