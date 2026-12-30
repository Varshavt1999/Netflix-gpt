import React from 'react'
import { IMG_CDN_URL } from '../utils/constants'

const MovieCard = ({movie}) => {
  return (
    <div className='w-48 h-72'>
        <img src={`${IMG_CDN_URL}${movie.poster_path}`} alt="movie poster" />    
    </div>
  )
}

export default MovieCard