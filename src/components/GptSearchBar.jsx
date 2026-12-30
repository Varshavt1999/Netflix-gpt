import React from 'react'
import { useSelector } from 'react-redux';
import lang from '../utils/languageConstants';

const GptSearchBar = () => {
    const langKey = useSelector((store) => store.config.lang);
  return (
    <div className='flex justify-center items-center pt-[10%]'>
        <form className="flex gap-4 bg-black w-1/2">
            <input type="text" placeholder={lang[langKey].gptSearchPlaceholder} className="w-full p-4 m-4 col-span-8 rounded-lg text-black bg-white"/>
            <button type="submit" className="text-white px-4 py-2 rounded-lg col-span-4">{lang[langKey].search}</button>
        </form> 
    </div>
  )
}

export default GptSearchBar