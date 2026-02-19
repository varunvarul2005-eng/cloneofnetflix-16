const Loader = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }

  return (
    <div className="flex items-center justify-center">
      <div className={`${sizes[size]} border-4 border-gray-700 border-t-netflix-red rounded-full animate-spin`}></div>
    </div>
  )
}

export default Loader
