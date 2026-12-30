import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptMovieSuggesions from './GptMovieSuggesions'
import { BANNER_IMAGE } from '../utils/constants'

const GptSearch = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden pb-8">
      <div className="absolute inset-0 -z-10 h-screen overflow-hidden">
                <img
                  src={BANNER_IMAGE}
                  alt="Netflix Logo"
            className="h-full w-full object-cover"
                />
              </div>
        <GptSearchBar/>
        <GptMovieSuggesions/>
    </div>
  )
}

export default GptSearch