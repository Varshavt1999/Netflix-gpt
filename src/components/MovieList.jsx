import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  return (
    <div className="p-3 text-white">
      <h2 className="mb-3 text-lg font-bold sm:mb-4 sm:text-xl">{title}</h2>
      <div className="flex overflow-x-auto overscroll-x-contain">
        <div className="flex gap-3">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
