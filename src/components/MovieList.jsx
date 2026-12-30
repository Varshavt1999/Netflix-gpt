import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  return (
    <div className="p-3  text-white">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <div className="flex overflow-x-scroll">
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
