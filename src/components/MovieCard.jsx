import React from 'react'
import { IMG_CDN_URL } from '../utils/constants'

const MovieCard = ({movie}) => {
  return (
    <div className='h-52 w-36 shrink-0 sm:h-60 sm:w-40 md:h-72 md:w-48'>
      <img className="h-full w-full rounded-sm object-cover" src={`${IMG_CDN_URL}${movie.poster_path}`} alt="movie poster" />
    </div>
  )
}

export default MovieCard