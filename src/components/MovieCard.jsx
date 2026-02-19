import { Link } from 'react-router-dom'

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="group relative overflow-hidden rounded-lg bg-gray-800 transition-all duration-300 hover:scale-105 hover:z-10">
        <div className="aspect-[2/3] overflow-hidden">
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-poster.jpg'}
            alt={movie.Title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster'
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-semibold text-lg mb-1 line-clamp-2">{movie.Title}</h3>
            <p className="text-gray-300 text-sm mb-3">{movie.Year} • {movie.Type}</p>
            <button className="w-full bg-netflix-red hover:bg-red-700 text-white py-2 px-4 rounded-md font-semibold transition-colors">
              View Details
            </button>
          </div>
        </div>
        <div className="p-4 bg-gray-800">
          <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1">{movie.Title}</h3>
          <p className="text-gray-400 text-xs">{movie.Year}</p>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard
