import axios from 'axios'

const API_KEY = '8af87b20'
const BASE_URL = 'https://www.omdbapi.com/'

export const searchMovies = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: query,
        type: 'movie'
      }
    })
    
    if (response.data.Response === 'False') {
      throw new Error(response.data.Error || 'No movies found')
    }
    
    return response.data.Search || []
  } catch (error) {
    throw new Error(error.response?.data?.Error || error.message || 'Failed to fetch movies')
  }
}

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        i: imdbID
      }
    })
    
    if (response.data.Response === 'False') {
      throw new Error(response.data.Error || 'Movie not found')
    }
    
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.Error || error.message || 'Failed to fetch movie details')
  }
}
