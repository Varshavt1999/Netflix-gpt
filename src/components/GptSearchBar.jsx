import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import lang from "../utils/languageConstants";
import client from "../utils/openai";
import { API_OPTIONS } from "../utils/constants";
import { addGptSearchResults } from "../utils/gptSlice";

const GptSearchBar = () => {
  const dispatch=useDispatch();
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);
  const searchMovieTMDB = async (movie) => {
    const url =
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(movie.trim())}&include_adult=false&language=en-US&page=1`;

    return fetch(url, API_OPTIONS)
      .then((res) => res.json())
      .then((json) =>
        json.results?.find(
          (result) => result.title.toLowerCase() === movie.trim().toLowerCase(),
        ) || json.results?.[0] || null,
      )
      .catch((err) => {
        console.error(err);
        return null;
      });
  };
  const handleGptSearchClick = async () => {
    const gptQuery = `Act as a movie recommendation system and suggest 5 movies based on the following query: ${searchText.current.value}. Only give the names of 5 movies, comma-separated, like the example result given ahead. Example result: Gadar, Sholay, Don, Cosmic Samson, Sarvam Maya.`;
    let result;
    try {
      result = await client.responses.create({
        model: "gpt-6.2-sol",
        instructions: "You are a movie recommendation assistant.",
        input: gptQuery,
      });
    } catch (error) {
      console.warn(
        "OpenAI request failed; using default recommendations.",
        error,
      );
      result = {
        output_text:
          "The Godfather, Inception, The Dark Knight, Interstellar, Parasite",
      };
    }
    const gptMovies= result.output_text.split(",")

   const promiseArray = gptMovies.map((movie)=>searchMovieTMDB(movie));
   const tmdbResults = await Promise.all(promiseArray);
   console.log(tmdbResults,"tmdbResults")
   dispatch(addGptSearchResults({movieNames:gptMovies, movieResults: tmdbResults}));
  };

  return (
    <div className="flex items-center justify-center px-4 pt-28 sm:pt-[10%]">
      <form
        className="flex w-full min-w-0 gap-2 bg-black sm:w-3/4 sm:gap-4 lg:w-1/2"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="text"
          placeholder={lang[langKey].gptSearchPlaceholder}
          className="m-2 min-w-0 flex-1 rounded-lg bg-white p-3 text-black sm:m-4 sm:p-4"
          ref={searchText}
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg px-3 py-2 text-sm text-white sm:px-4 sm:text-base"
          onClick={handleGptSearchClick}
        >
          {lang[langKey].search}
        </button>
      </form>

    </div>
  );
};

export default GptSearchBar;
