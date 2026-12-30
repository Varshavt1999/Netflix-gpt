import React from 'react'
import { FaPlay } from "react-icons/fa";
import { LuBadgeInfo } from "react-icons/lu";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute flex aspect-video w-full flex-col justify-center bg-gradient-to-r from-black/80 to-transparent px-3 text-white sm:px-8 md:px-16 lg:px-24">
      <h1 className="line-clamp-1 text-xl font-bold sm:text-4xl lg:text-5xl">{title}</h1>
      <p className="mt-1 line-clamp-2 w-full text-[10px] sm:mt-4 sm:line-clamp-3 sm:w-2/3 sm:text-base lg:line-clamp-none lg:w-1/4 lg:text-lg">{overview}</p>
      <div className="mt-2 flex items-center gap-2 sm:mt-6 sm:gap-4">
        <button className="flex w-1/2 items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-black hover:bg-white/80 sm:w-[180px] sm:px-8 sm:text-lg">
          <FaPlay className="text-black"/>Play
        </button>
        <button className="flex w-1/2 items-center justify-center gap-2 rounded-lg bg-gray-500/50 px-3 py-2 text-sm font-bold text-white hover:bg-gray-500/80 sm:w-[180px] sm:px-8 sm:text-base">
          <LuBadgeInfo className="text-white"/>More Info
        </button>
      </div>
    </div>
  )
}

export default VideoTitle