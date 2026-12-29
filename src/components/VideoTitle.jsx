import React from 'react'
import { FaPlay } from "react-icons/fa";
import { LuBadgeInfo } from "react-icons/lu";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="pt-[-50%] px-24 absolute text-white bg-gradient-to-r from-black/80 to-transparent w-screen  aspect-video flex flex-col justify-center">
      <h1 className="text-5xl font-bold">{title}</h1>
      <p className="text-lg mt-4 w-1/4">{overview}</p>
      <div className="mt-6 flex items-center gap-4">
        <button className="bg-white text-lg text-black px-8 py-2 font-bold hover:bg-white/80 flex items-center justify-center gap-2 rounded-lg w-[180px] ">
          <FaPlay className="text-black"/>Play
        </button>
        <button className="bg-gray-500/50 text-white px-8 py-2 font-bold hover:bg-gray-500/80 flex items-center justify-center gap-2 rounded-lg w-[180px]">
          <LuBadgeInfo className="text-white"/>More Info
        </button>
      </div>
    </div>
  )
}

export default VideoTitle